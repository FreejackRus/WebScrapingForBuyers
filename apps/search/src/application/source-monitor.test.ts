import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import type { Offer, SourceCheck } from "@peremena/contracts";
import { describe, expect, it, vi } from "vitest";

import type { SourceAdapter } from "../domain/source-adapter.js";
import { canaryFor, DEFAULT_CANARY, probe, SourceMonitor, sourceAlerts, summarizeSource } from "./source-monitor.js";

const check = (ok: boolean, at: string): SourceCheck => ({ source: "Ozon", ok, rows: ok ? 5 : 0, ms: 10, checkedAt: at });

describe("source monitor", () => {
  it("picks canaries per source with a marketplace default", () => {
    expect(canaryFor("NETLAB")).toBe("Pantum TL-5120P");
    expect(canaryFor("СРВТрейд")).toBe("818202-B21");
    expect(canaryFor("Wildberries")).toBe(DEFAULT_CANARY);
  });

  it("counts trailing failures and remembers the last success", () => {
    const health = summarizeSource("Ozon", [check(true, "t1"), check(false, "t2"), check(false, "t3"), check(false, "t4")]);
    expect(health.consecutiveFailures).toBe(3);
    expect(health.lastSuccessAt).toBe("t1");
    expect(sourceAlerts([health])).toEqual(["Источник Ozon не отвечает 3 проверки подряд"]);
    expect(sourceAlerts([summarizeSource("Ozon", [check(false, "a"), check(true, "b")])])).toEqual([]);
  });

  it("treats an empty answer and a timeout as failures", async () => {
    const empty: SourceAdapter = { name: "WB", search: async () => [] };
    const hang: SourceAdapter = { name: "Slow", search: () => new Promise<Offer[]>(() => undefined) };
    expect((await probe(empty, 1000)).ok).toBe(false);
    const timedOut = await probe(hang, 20);
    expect(timedOut.ok).toBe(false);
    expect(timedOut.error).toMatch(/Нет ответа/);
  });

  it.each([
    { freshness: "cached", outcome: "cached" },
    { freshness: "fallback", outcome: "fallback" },
    { freshness: "collected", outcome: "live" },
    { freshness: "unknown", outcome: "unknown" },
  ] as const)("reports $freshness as $outcome", async ({ freshness, outcome }) => {
    const source: SourceAdapter = { name: "Ситилинк", search: async () => [{ freshness }] as Offer[] };
    const live = outcome === "live";
    expect(await probe(source, 1000)).toMatchObject({ outcome, ok: live, rows: Number(live) });
  });

  it.each([
    ["офисный агент ответил 502 — citilink HTTP 429", "rate_limited"],
    ["citilink: пауза после HTTP 429", "paused"],
    ["Ситилинк: источник временно недоступен; автоматическая проверка при следующем поиске.", "paused"],
    ["ECONNREFUSED", "error"],
  ] as const)("distinguishes %s from other errors", async (message, outcome) => {
    const source: SourceAdapter = { name: "Ситилинк", search: async () => { throw new Error(message); } };
    expect(await probe(source, 1000)).toMatchObject({ outcome, ok: false });
  });

  it("counts new outcomes and leaves old ambiguous cache observations unknown", () => {
    const report = summarizeSource("Ситилинк", [
      check(true, "t1"),
      { ...check(false, "t2"), error: "Ответ из кеша, живой результат не подтверждён" },
      { ...check(false, "t3"), outcome: "cached" },
      { ...check(false, "t4"), outcome: "fallback" },
      { ...check(false, "t5"), outcome: "paused" },
    ]);
    expect(report.outcomeCounts).toEqual({ live: 1, unknown: 1, cached: 1, fallback: 1, paused: 1 });
  });

  it("does not schedule another round when stopped during a check", async () => {
    vi.useFakeTimers();
    const search = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5));
      return [];
    });
    const monitor = new SourceMonitor(() => [{ name: "Test", search }]);
    try {
      monitor.schedule(1, 10);
      await vi.advanceTimersByTimeAsync(10);
      expect(search).toHaveBeenCalledTimes(1);
      monitor.stop();
      await vi.advanceTimersByTimeAsync(60_020);
      expect(search).toHaveBeenCalledTimes(1);
      expect((await monitor.report()).sources[0]?.history).toHaveLength(1);
    } finally {
      monitor.stop();
      vi.useRealTimers();
    }
  });

  it("replaces the existing schedule and disables it when the interval is zero", async () => {
    vi.useFakeTimers();
    const search = vi.fn(async () => []);
    const monitor = new SourceMonitor(() => [{ name: "Test", search }]);
    try {
      monitor.schedule(1, 10);
      monitor.schedule(2, 20);
      await vi.advanceTimersByTimeAsync(10);
      expect(search).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(10);
      expect(search).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(120_000);
      expect(search).toHaveBeenCalledTimes(2);
      monitor.schedule(0);
      await vi.advanceTimersByTimeAsync(120_000);
      expect(search).toHaveBeenCalledTimes(2);
    } finally {
      monitor.stop();
      vi.useRealTimers();
    }
  });

  it.each([false, true])("defers a busy source without recording a check (stopped: %s)", async (stop) => {
    vi.useFakeTimers();
    const search = vi.fn(async () => []);
    let busy = true;
    const monitor = new SourceMonitor(() => [{ name: "AliExpress", search }], {
      deferSource: { name: "AliExpress", isBusy: () => busy },
    });
    try {
      monitor.schedule(60, 10);
      await vi.advanceTimersByTimeAsync(5_020);
      expect(search).not.toHaveBeenCalled();
      expect((await monitor.report()).sources[0]?.history).toHaveLength(0);
      if (stop) monitor.stop();
      busy = false;
      await vi.advanceTimersByTimeAsync(5_000);
      expect(search).toHaveBeenCalledTimes(stop ? 0 : 1);
      expect((await monitor.report()).running).toBe(false);
    } finally {
      monitor.stop();
      vi.useRealTimers();
    }
  });

  it("runs a replacement schedule after the deferred round exits", async () => {
    vi.useFakeTimers();
    const search = vi.fn(async () => []);
    let busy = true;
    const monitor = new SourceMonitor(() => [{ name: "AliExpress", search }], {
      deferSource: { name: "AliExpress", isBusy: () => busy },
    });
    try {
      monitor.schedule(60, 10);
      await vi.advanceTimersByTimeAsync(20);
      monitor.schedule(60, 10);
      await vi.advanceTimersByTimeAsync(10);
      busy = false;
      await vi.advanceTimersByTimeAsync(5_000);
      expect(search).toHaveBeenCalledTimes(1);
    } finally {
      monitor.stop();
      vi.useRealTimers();
    }
  });

  it("checks other suppliers before waiting on a busy AliExpress", async () => {
    vi.useFakeTimers();
    const ali = vi.fn(async () => []);
    const distributor = vi.fn(async () => []);
    const monitor = new SourceMonitor(() => [
      { name: "AliExpress", search: ali },
      { name: "NETLAB", search: distributor },
    ], { pauseMs: 0, deferSource: { name: "AliExpress", isBusy: () => true } });
    try {
      monitor.schedule(60, 10);
      await vi.advanceTimersByTimeAsync(20);
      expect(distributor).toHaveBeenCalledTimes(1);
      expect(ali).not.toHaveBeenCalled();
    } finally {
      monitor.stop();
      await vi.advanceTimersByTimeAsync(5_000);
      vi.useRealTimers();
    }
  });

  it("keeps checking other suppliers in later rounds under continuous load", async () => {
    vi.useFakeTimers();
    const ali = vi.fn(async () => []);
    const distributor = vi.fn(async () => []);
    const monitor = new SourceMonitor(() => [
      { name: "AliExpress", search: ali },
      { name: "NETLAB", search: distributor },
    ], { pauseMs: 0, deferSource: { name: "AliExpress", isBusy: () => true } });
    try {
      monitor.schedule(1, 10);
      await vi.advanceTimersByTimeAsync(120_020);
      expect(distributor).toHaveBeenCalledTimes(2);
      expect(ali).not.toHaveBeenCalled();
      expect((await monitor.report()).sources[0]?.history).toHaveLength(0);
    } finally {
      monitor.stop();
      await vi.advanceTimersByTimeAsync(5_000);
      vi.useRealTimers();
    }
  });

  it("runs canaries sequentially, keeps 24 checks and persists them", async () => {
    const file = join(await mkdtemp(join(tmpdir(), "monitor-")), "m.json");
    const seen: string[] = [];
    const source: SourceAdapter = {
      name: "Ozon",
      search: async (product) => {
        seen.push(product.name);
        return [{ id: "1" } as Offer];
      },
    };
    const monitor = new SourceMonitor(() => [source], { file, pauseMs: 0 });
    for (let i = 0; i < 26; i += 1) await monitor.runOnce();
    const report = await monitor.report();
    expect(report.sources[0]?.history).toHaveLength(24);
    expect(report.sources[0]?.last?.ok).toBe(true);
    expect(seen[0]).toMatch(/M240/i);
    const stored = JSON.parse(await readFile(file, "utf8")) as Record<string, unknown[]>;
    expect(stored.Ozon).toHaveLength(24);
    const reloaded = await new SourceMonitor(() => [source], { file }).report();
    expect(reloaded.sources[0]?.history).toHaveLength(24);
  });

  it("persists a completed check while the next source is still running", async () => {
    const file = join(await mkdtemp(join(tmpdir(), "monitor-")), "m.json");
    let startSecond!: () => void;
    let finishSecond!: () => void;
    const secondStarted = new Promise<void>((resolve) => { startSecond = resolve; });
    const secondFinished = new Promise<void>((resolve) => { finishSecond = resolve; });
    const sources: SourceAdapter[] = [
      { name: "First", search: async () => [] },
      { name: "Second", search: async () => {
        startSecond();
        await secondFinished;
        return [];
      } },
    ];
    const createMonitor = () => new SourceMonitor(() => sources, { file, pauseMs: 0 });
    const round = createMonitor().runOnce();
    try {
      await secondStarted;
      const reloaded = await createMonitor().report();
      expect(reloaded.sources.map((source) => source.history.length)).toEqual([1, 0]);
    } finally {
      finishSecond();
      await round;
    }
    const reloaded = await createMonitor().report();
    expect(reloaded.sources.map((source) => source.history.length)).toEqual([1, 1]);
  });
});
