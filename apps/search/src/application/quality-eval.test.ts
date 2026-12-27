import { fileURLToPath } from "node:url";

import type { Offer, QualityResult } from "@peremena/contracts";
import { describe, expect, it } from "vitest";

import { loadQualityCases, nextRunDelay, QualityEvaluator, qualityAlerts, scoreCase, summarize } from "./quality-eval.js";

const offer = (title: string, source: string, rank: number, availability = "в наличии"): Offer =>
  ({ id: `${source}-${rank}`, title, source, procurementRank: rank, availability }) as Offer;

const base: QualityResult = {
  at: "2026-10-01T00:00:00.000Z", cases: 30, marketplacePrecision: 0.9, distributorPrecision: null,
  empty: 1, inStockShare: 1, perfect: 20, failedQueries: [], alerts: [],
};

describe("quality eval", () => {
  it("scores marketplace and distributor tabs separately by rank", () => {
    const score = scoreCase({ query: "i5-12400f", top: "12400f", notTop: "компьютер" }, [
      offer("Компьютер i5-12400F", "Ozon", 3),
      offer("Процессор i5-12400F", "Ozon", 1),
      offer("Intel i5-12400F BOX", "Wildberries", 2, "нет в наличии"),
      offer("Intel 12400F OEM", "NETLAB", 1),
    ]);
    expect(score.precision).toBeCloseTo(2 / 3);
    expect(score.distributorPrecision).toBe(1);
    expect(score.topInStock).toBe(2);
    expect(score.top[2]).toMatch(/^✗ \[Ozon\] Компьютер/);
  });

  it("summarizes and lists failed queries", () => {
    const result = summarize(
      [
        { query: "a", total: 5, marketplaceRows: 3, precision: 1, distributorRows: 0, topInStock: 3, top: [] },
        { query: "b", total: 0, marketplaceRows: 0, precision: 0, distributorRows: 0, topInStock: 0, top: [] },
      ],
      "now",
    );
    expect(result).toMatchObject({ cases: 2, marketplacePrecision: 0.5, empty: 1, perfect: 1, distributorPrecision: null, alerts: [] });
    expect(result.failedQueries.map((q) => q.query)).toEqual(["b"]);
  });

  it("reports marketplace coverage separately, including wrong results in the precision denominator", () => {
    const c = { query: "ssd", top: "ssd" };
    const scores = [
      scoreCase(c, [offer("SSD", "Ozon", 1), offer("HDD", "Ozon", 2)]),
      scoreCase(c, [offer("HDD", "Ozon", 1)]),
      scoreCase(c, [1, 2, 3, 4].map((rank) => offer("SSD", "NETLAB", rank))),
      scoreCase(c, []),
    ];
    expect(summarize(scores, "now")).toMatchObject({
      marketplacePrecision: 0.125, marketplacePrecisionOnResults: 0.25,
      marketplaceCases: 2, marketplaceCoverage: 0.5, distributorOnly: 1, empty: 1,
    });
    expect(summarize(scores.slice(2), "now")).toMatchObject({
      marketplacePrecisionOnResults: null, marketplaceCoverage: 0, marketplaceCases: 0,
    });
  });

  it("distinguishes empty responses from failed and unfinished searches, even for non-article cases", async () => {
    const evaluator = new QualityEvaluator(
      async (query, observe) => {
        if (query === "failed") throw new Error("transport failed");
        if (query === "unavailable") observe?.([], [{ source: "Ozon", status: "error", outcome: "unavailable" }]);
        if (query === "slow") observe?.([], [{ source: "Ozon", status: "loading" }]);
        if (query === "empty") {
          observe?.([], [{ source: "Ozon", status: "loading" }]);
          observe?.([], [{ source: "Ozon", status: "done", outcome: "nothing_found" }]);
        }
        if (query === "partial") {
          observe?.([], [{ source: "Ozon", status: "error" }, { source: "Авито", status: "done" }]);
          return [offer("SSD", "Авито", 1)];
        }
        return [];
      },
      () => ["failed", "unavailable", "slow", "empty", "partial"].map((query) => ({ query })),
    );
    await expect(evaluator.run()).resolves.toMatchObject({
      cases: 5, marketplaceCases: 1, marketplacePrecision: 0.2, marketplacePrecisionOnResults: 1,
      empty: 4, errors: 3, emptyWithoutErrors: 1,
    });
  });

  it("alerts on a 5-point precision drop or 3 more empty results", () => {
    expect(qualityAlerts(base, { ...base, marketplacePrecision: 0.86 })).toEqual([]);
    expect(qualityAlerts(base, { ...base, marketplacePrecision: 0.85 })[0]).toMatch(/90% → 85%/);
    expect(qualityAlerts(base, { ...base, empty: 4 })[0]).toMatch(/пустых выдач 1 → 4/);
    expect(qualityAlerts(undefined, base)).toEqual([]);
  });

  it("measures the first fresh article match per source and counts misses", async () => {
    let now = 0;
    const exact = { ...offer("Kyocera 302N494021", "Ozon", 1), assessment: { group: "match" as const, reasons: [] } };
    const stale = { ...exact, source: "AliExpress", freshness: "fallback" as const };
    const wrong = { ...exact, source: "AliExpress", title: "Kyocera 302N494021X" };
    const sources = [
      { source: "Ozon", status: "done" as const },
      { source: "AliExpress", status: "done" as const },
    ];
    const evaluator = new QualityEvaluator(
      async (_query, observe) => {
        now = 100;
        observe?.([stale, wrong], sources);
        now = 900;
        observe?.([stale, wrong, exact], sources);
        now = 1200;
        observe?.([stale, wrong, exact], sources);
        return [stale, wrong, exact];
      },
      () => [{ query: "302N494021", top: "\\b302N494021\\b", article: true }],
      undefined,
      () => now,
    );
    expect((await evaluator.run()).articleCoverage).toEqual({
      cases: 1,
      matchedQueries: 1,
      queries: [{ query: "302N494021", sources: [
        { source: "Ozon", firstMatchMs: 900 },
        { source: "AliExpress", firstMatchMs: null },
      ] }],
    });
  });

  it("schedules the first run no sooner than the minimum delay", () => {
    const week = 7 * 86_400_000;
    const now = Date.parse(base.at);
    expect(nextRunDelay(undefined, week, now, 600_000)).toBe(600_000);
    expect(nextRunDelay(base, week, now + week * 2, 600_000)).toBe(600_000);
    expect(nextRunDelay(base, week, now + 86_400_000, 600_000)).toBe(6 * 86_400_000);
  });

  it("keeps the weekly set small and the opt-in benchmark at 100 distinct queries", () => {
    const weekly = loadQualityCases();
    expect(weekly).toHaveLength(33);
    const extra = loadQualityCases(fileURLToPath(new URL("../../../../eval/search-cases-extra.json", import.meta.url)));
    const all = [...weekly, ...extra];
    expect(all).toHaveLength(100);
    expect(new Set(all.map(({ query }) => query.trim().toLowerCase())).size).toBe(100);
    for (const c of extra) {
      expect(c.top).toBeTruthy();
      expect(scoreCase(c, [offer(c.query, "Ozon", 1)]).precision, c.query).toBe(1);
    }
  });

  it("runs cases sequentially and keeps one run at a time", async () => {
    let active = 0;
    let maxActive = 0;
    const evaluator = new QualityEvaluator(
      async (query) => {
        active += 1;
        maxActive = Math.max(maxActive, active);
        await new Promise((resolve) => setTimeout(resolve, 2));
        active -= 1;
        return query === "x" ? [offer("X thing", "Ozon", 1)] : [];
      },
      () => [{ query: "x", top: "x" }, { query: "y", top: "y" }],
    );
    expect(evaluator.trigger()).toBe(true);
    expect(evaluator.trigger()).toBe(false);
    const result = await evaluator.run();
    expect(maxActive).toBe(1);
    expect(result).toMatchObject({ cases: 2, empty: 1, perfect: 1 });
    expect((await evaluator.report()).results).toHaveLength(1);
  });
});

describe("quiet hour", async () => {
  const { nextRunDelay } = await import("./quality-eval.js");
  it("moves a due run to the next quiet hour", () => {
    const now = Date.parse("2026-10-13T10:00:00Z");
    expect(new Date(now + nextRunDelay(undefined, 7 * 86_400_000, now, 600_000, 23)).toISOString()).toBe("2026-10-13T23:00:00.000Z");
    expect(nextRunDelay(undefined, 7 * 86_400_000, now, 600_000)).toBe(600_000);
  });
});
