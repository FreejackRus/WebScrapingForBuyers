import type { Offer, Product } from "@peremena/contracts";
import { describe, expect, it, vi } from "vitest";

import { rawFoundOf, withRawFound, type SourceAdapter } from "../../domain/source-adapter.js";
import { mergeSourceFallbacks, FallbackSourceAdapter } from "./fallback-source-adapter.js";

const product: Product = {
  id: "test",
  brand: "Logitech",
  model: "MX Master 3S",
  name: "Logitech MX Master 3S",
  mpn: "910-006559",
  category: "Мыши",
  characteristics: {},
};

const offer: Offer = {
  id: "real",
  source: "DNS",
  seller: "DNS",
  title: product.name,
  price: 8_000,
  priceCondition: "Публичная цена",
  currency: "RUB",
  availability: "В наличии",
  condition: "new",
  match: "probable",
  url: "https://example.com",
  fetchedAt: new Date().toISOString(),
  demo: false,
};

describe("FallbackSourceAdapter", () => {
  it("pauses Ozon after a confirmed block and probes it again after the pause", async () => {
    vi.useFakeTimers();
    try {
      const probe = vi.fn<SourceAdapter["search"]>()
        .mockRejectedValueOnce(new Error("Ozon returned HTTP 403 (cdp_blocked)"))
        .mockResolvedValue([]);
      const [source] = mergeSourceFallbacks([[{ name: "Ozon", search: probe }]]);
      await expect(source!.search(product)).rejects.toThrow("403");
      await expect(source!.search(product)).rejects.toThrow("временно недоступен");
      expect(probe).toHaveBeenCalledTimes(1);
      vi.advanceTimersByTime(15 * 60_000);
      await expect(source!.search(product)).resolves.toEqual([]);
      expect(probe).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("shares the Citilink cooldown across callers after the office agent reports a limit", async () => {
    const office = vi.fn<SourceAdapter["search"]>().mockRejectedValue(new Error("Ситилинк: офисный агент ответил 502 — HTTP 429"));
    const mcp = vi.fn<SourceAdapter["search"]>().mockResolvedValue([]);
    const [source] = mergeSourceFallbacks([[{ name: "Ситилинк", search: office }], [{ name: "Ситилинк", search: mcp }]]);
    await expect(source!.search(product)).rejects.toThrow("429");
    await expect(source!.search(product)).rejects.toThrow("временно недоступен");
    expect(office).toHaveBeenCalledTimes(1);
    expect(mcp).not.toHaveBeenCalled();
  });

  it.each([false, true])("retains raw result counts after Citilink fallback filters every row (office failure: %s)", async (officeFailed) => {
    const office = { name: "Ситилинк", search: async () => {
      if (officeFailed) throw new Error("Ситилинк: офисный агент недоступен");
      return [];
    } };
    const fallback = { name: "Ситилинк", search: async () => withRawFound([], 36) };
    const offers = await new FallbackSourceAdapter("Ситилинк", [office, fallback]).search(product);
    expect(offers).toEqual([]);
    expect(rawFoundOf(offers)).toBe(36);
  });

  it("does not start another adapter after the parent deadline", async () => {
    const stop = new AbortController();
    const office = { name: "Ситилинк", search: async () => { stop.abort(); return []; } };
    const fallback = vi.fn<SourceAdapter["search"]>().mockResolvedValue([]);
    const source = new FallbackSourceAdapter("Ситилинк", [office, { name: "Ситилинк", search: fallback }]);
    await expect(source.search(product, stop.signal)).rejects.toThrow();
    expect(fallback).not.toHaveBeenCalled();
  });

  it("uses the next adapter after a transport error", async () => {
    const failing: SourceAdapter = {
      name: "DNS",
      search: async () => {
        throw new Error("blocked");
      },
    };
    const fallback: SourceAdapter = {
      name: "DNS",
      search: async () => [offer],
    };

    const source = new FallbackSourceAdapter("DNS", [failing, fallback]);
    await expect(source.search(product)).resolves.toEqual([offer]);
  });

  it("does not fall through after a DNS Qrator/429 block", async () => {
    const failing: SourceAdapter = {
      name: "DNS",
      search: async () => {
        throw new Error("HTTP 401 Qrator");
      },
    };
    const fallback: SourceAdapter = {
      name: "DNS",
      search: async () => [offer],
    };

    const source = new FallbackSourceAdapter("DNS", [failing, fallback]);
    await expect(source.search(product)).rejects.toThrow(/401 Qrator/);
  });

  it("does not HTTP-fallback after WB MCP 429", async () => {
    const failing: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("WB: лимит запросов. Подождите и повторите поиск.");
      },
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: vi.fn(async () => [offer]),
    };

    const source = new FallbackSourceAdapter("Wildberries", [failing, fallback]);
    await expect(source.search(product)).rejects.toThrow(/лимит запросов/);
    expect(fallback.search).not.toHaveBeenCalled();
  });

  it("does not HTTP-fallback after a live WB empty-catalog error", async () => {
    const failing: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("WB: пустой ответ каталога. Повторите поиск.");
      },
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: vi.fn(async () => [offer]),
    };

    const source = new FallbackSourceAdapter("Wildberries", [failing, fallback]);
    await expect(source.search(product)).rejects.toThrow(/пустой ответ каталога/);
    expect(fallback.search).not.toHaveBeenCalled();
  });

  it("does not HTTP-fallback when WB MCP already returned empty", async () => {
    const empty: SourceAdapter = {
      name: "Wildberries",
      search: async () => [],
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: vi.fn(async () => [offer]),
    };

    const source = new FallbackSourceAdapter("Wildberries", [empty, fallback]);
    await expect(source.search(product)).resolves.toEqual([]);
    expect(fallback.search).not.toHaveBeenCalled();
  });

  it("HTTP-fallbacks WB once after a stale search-goods category clash", async () => {
    const failing: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("WB: каталог недоступен, чужая категория.");
      },
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: async () => [offer],
    };

    const source = new FallbackSourceAdapter("Wildberries", [failing, fallback]);
    await expect(source.search(product)).resolves.toEqual([offer]);
  });

  it("keeps a single short WB line when stale catalog then rate-limits", async () => {
    const failing: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("WB: каталог недоступен, чужая категория.");
      },
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("WB: лимит запросов. Подождите 41 с.");
      },
    };

    const source = new FallbackSourceAdapter("Wildberries", [failing, fallback]);
    await expect(source.search(product)).rejects.toThrow(/^WB: лимит запросов\. Подождите 41 с\.$/);
  });

  it("does not HTTP-fallback after a live WB model-drop", async () => {
    const failing: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("WB: нет подходящих карточек (28 отсеяны).");
      },
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: vi.fn(async () => [offer]),
    };

    const source = new FallbackSourceAdapter("Wildberries", [failing, fallback]);
    await expect(source.search(product)).rejects.toThrow(/нет подходящих карточек/);
    expect(fallback.search).not.toHaveBeenCalled();
  });

  it("HTTP-fallbacks WB only when MCP is down without a rate-limit", async () => {
    const failing: SourceAdapter = {
      name: "Wildberries",
      search: async () => {
        throw new Error("MCP connection refused");
      },
    };
    const fallback: SourceAdapter = {
      name: "Wildberries",
      search: async () => [offer],
    };

    const source = new FallbackSourceAdapter("Wildberries", [failing, fallback]);
    await expect(source.search(product)).resolves.toEqual([offer]);
  });

  it("reports all errors when every adapter fails", async () => {
    const sources: SourceAdapter[] = ["MCP blocked", "HTTP catalog failed"].map((message) => ({
      name: "DNS",
      search: async () => {
        throw new Error(message);
      },
    }));

    const source = new FallbackSourceAdapter("DNS", sources);
    await expect(source.search(product)).rejects.toThrow("MCP blocked → fallback: HTTP catalog failed");
  });
});
