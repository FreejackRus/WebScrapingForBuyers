import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { hasCurrentOfferData, type SourceCheck, type SourceCheckOutcome, type SourceHealth, type SourceHealthReport } from "@peremena/contracts";

import type { SourceAdapter } from "../domain/source-adapter.js";
import { productFromQuery } from "../domain/product-from-query.js";

/**
 * Canary query per source: something the source is known to stock, so «0 rows» means trouble.
 * Distributors carry server/printer catalogues, not mice — they get their own canaries.
 */
const CANARIES: Record<string, string> = {
  NETLAB: "Pantum TL-5120P",
  "СРВТрейд": "818202-B21",
  Servermall: "Lenovo ThinkSystem SR650 V2",
};
export const DEFAULT_CANARY = "Мышь Logitech M240";
export const HISTORY_PER_SOURCE = 24;
const DEFER_RECHECK_MS = 5_000;
const DEFER_MAX_CHECKS = 12;
/** Consecutive failed checks that raise an admin banner. */
export const FAILURE_ALERT_THRESHOLD = 3;

export function canaryFor(source: string): string {
  return CANARIES[source] ?? DEFAULT_CANARY;
}

/** Newest-last history → the source's current health. Pure, so the table and alerts are testable. */
export function summarizeSource(source: string, checks: SourceCheck[]): SourceHealth {
  let consecutiveFailures = 0;
  for (let i = checks.length - 1; i >= 0 && !checks[i]!.ok; i -= 1) consecutiveFailures += 1;
  const lastSuccess = [...checks].reverse().find((check) => check.ok);
  const last = checks.at(-1);
  const outcomeCounts: NonNullable<SourceHealth["outcomeCounts"]> = {};
  for (const check of checks) {
    const outcome = check.outcome ?? (check.ok ? "live" : "unknown");
    outcomeCounts[outcome] = (outcomeCounts[outcome] ?? 0) + 1;
  }
  return {
    source,
    canary: canaryFor(source),
    consecutiveFailures,
    history: checks,
    outcomeCounts,
    ...(last ? { last } : {}),
    ...(lastSuccess ? { lastSuccessAt: lastSuccess.checkedAt } : {}),
  };
}

export function sourceAlerts(sources: SourceHealth[]): string[] {
  return sources
    .filter((source) => source.consecutiveFailures >= FAILURE_ALERT_THRESHOLD)
    .map((source) => `Источник ${source.source} не отвечает ${source.consecutiveFailures} проверки подряд`);
}

export interface SourceMonitorOptions {
  file?: string;
  timeoutMs?: number;
  /** Pause between canaries: sequential and spaced so WB does not rate-limit the real users. */
  pauseMs?: number;
  now?: () => number;
  deferSource?: { name: string; isBusy: () => boolean };
}

export class SourceMonitor {
  private readonly checks = new Map<string, SourceCheck[]>();
  private running: Promise<void> | undefined;
  private timer: NodeJS.Timeout | undefined;
  private loaded: Promise<void>;

  constructor(
    private readonly sources: () => SourceAdapter[],
    private readonly options: SourceMonitorOptions = {},
  ) {
    this.loaded = this.load();
  }

  async report(): Promise<SourceHealthReport> {
    await this.loaded;
    const names = new Set([...this.sources().map((source) => source.name)]);
    const sources = [...names].map((name) => summarizeSource(name, this.checks.get(name) ?? []));
    return { sources, alerts: sourceAlerts(sources), running: this.running !== undefined };
  }

  /** One canary round; concurrent calls share the round in flight. */
  runOnce(shouldContinue: () => boolean = () => true): Promise<void> {
    this.running ??= this.round(shouldContinue).finally(() => {
      this.running = undefined;
    });
    return this.running;
  }

  /** Replaces the schedule. Zero disables it; the first round waits `firstDelayMs`. */
  schedule(minutes: number, firstDelayMs = 120_000): void {
    this.stop();
    if (!(minutes > 0)) return;
    const tick = (delay: number) => {
      const timer = setTimeout(() => {
        void this.runScheduledRound(timer).finally(() => {
          if (this.timer === timer) tick(minutes * 60_000);
        });
      }, delay);
      this.timer = timer;
      timer.unref?.();
    };
    tick(firstDelayMs);
  }

  stop(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
  }

  private async runScheduledRound(timer: NodeJS.Timeout): Promise<void> {
    // A replacement may fire while the old round is finishing its current check.
    await this.running;
    if (this.timer === timer) await this.runOnce(() => this.timer === timer);
  }

  private async round(shouldContinue: () => boolean): Promise<void> {
    await this.loaded;
    const now = this.options.now ?? Date.now;
    const pauseMs = this.options.pauseMs ?? 5_000;
    const sources = this.sources();
    const deferred = this.options.deferSource;
    const ordered = deferred
      ? [...sources.filter((source) => source.name !== deferred.name), ...sources.filter((source) => source.name === deferred.name)]
      : sources;
    for (const [index, source] of ordered.entries()) {
      if (index > 0 && pauseMs > 0) await new Promise((resolve) => setTimeout(resolve, pauseMs));
      if (deferred?.name === source.name) {
        for (let checks = 0; checks < DEFER_MAX_CHECKS && shouldContinue() && deferred.isBusy(); checks += 1) {
          await new Promise((resolve) => setTimeout(resolve, DEFER_RECHECK_MS));
        }
        // A busy source can miss this round without creating a health observation.
        if (deferred.isBusy()) continue;
      }
      if (!shouldContinue()) return;
      const check = await probe(source, this.options.timeoutMs ?? 60_000, now);
      const history = [...(this.checks.get(source.name) ?? []), check].slice(-HISTORY_PER_SOURCE);
      this.checks.set(source.name, history);
      await this.save();
    }
  }

  private async load(): Promise<void> {
    if (!this.options.file) return;
    try {
      const raw = JSON.parse(await readFile(this.options.file, "utf8")) as Record<string, SourceCheck[]>;
      for (const [name, checks] of Object.entries(raw)) {
        if (Array.isArray(checks)) this.checks.set(name, checks.slice(-HISTORY_PER_SOURCE));
      }
    } catch {
      // No file yet or unreadable: start with an empty history.
    }
  }

  private async save(): Promise<void> {
    if (!this.options.file) return;
    try {
      await mkdir(dirname(this.options.file), { recursive: true });
      const temporaryFile = `${this.options.file}.tmp`;
      await writeFile(temporaryFile, JSON.stringify(Object.fromEntries(this.checks)), "utf8");
      await rename(temporaryFile, this.options.file);
    } catch {
      // Monitoring must never take the search service down.
    }
  }
}

function checkErrorOutcome(message: string): SourceCheckOutcome {
  if (/пауза после|автоматическая проверка при следующем поиске|проверка доступности уже выполняется/iu.test(message)) return "paused";
  if (/\b429\b|лимит запросов|rate[- ]limit/iu.test(message)) return "rate_limited";
  if (/нет ответа за|timeout|timed\s*out|aborted/iu.test(message)) return "timeout";
  return "error";
}

/** Calls the adapter directly. It may still return its own cached or fallback offers. */
export async function probe(source: SourceAdapter, timeoutMs: number, now: () => number = Date.now): Promise<SourceCheck> {
  const started = now();
  const controller = new AbortController();
  let timer: NodeJS.Timeout | undefined;
  try {
    const offers = await Promise.race([
      source.search(productFromQuery(canaryFor(source.name), "query"), controller.signal),
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => {
          controller.abort();
          reject(new Error(`Нет ответа за ${Math.round(timeoutMs / 1000)} с`));
        }, timeoutMs);
      }),
    ]);
    const realOffers = offers.filter((offer) => !offer.demo);
    const rows = realOffers.filter(hasCurrentOfferData).length;
    const outcome = rows > 0 ? "live"
      : realOffers.some((offer) => offer.freshness === "fallback") ? "fallback"
      : realOffers.some((offer) => offer.freshness === "cached") ? "cached"
      : offers.length > 0 ? "unknown" : "empty";
    const notes = {
      fallback: "Архивный ответ после сбоя, живой результат не подтверждён",
      cached: "Свежий кеш, нового ответа магазина нет",
      unknown: "Свежесть ответа не подтверждена",
      empty: "Пустой ответ на контрольный запрос",
    };
    return {
      source: source.name,
      ok: rows > 0,
      rows,
      ms: now() - started,
      checkedAt: new Date(now()).toISOString(),
      outcome,
      ...(outcome !== "live" ? { error: notes[outcome] } : {}),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      source: source.name,
      ok: false,
      rows: 0,
      ms: now() - started,
      checkedAt: new Date(now()).toISOString(),
      outcome: checkErrorOutcome(message),
      error: message.slice(0, 300),
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
