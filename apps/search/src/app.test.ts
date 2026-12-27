import type { Offer, Product, SearchSnapshot } from "@peremena/contracts";
import { afterEach, describe, expect, it, vi } from "vitest";

import { buildSearchApp } from "./app.js";
import type { SourceAdapter } from "./domain/source-adapter.js";
import { McpMarketplaceAdapter } from "./infrastructure/sources/mcp-marketplace-adapter.js";

function mergeSnapshotOffers(current: SearchSnapshot | undefined, incoming: SearchSnapshot): SearchSnapshot {
  if (!current || current.id !== incoming.id) return incoming;
  const ids = new Set(incoming.offers.map((offer) => offer.id));
  return {
    ...incoming,
    offers: [...incoming.offers, ...current.offers.filter((offer) => !ids.has(offer.id))],
  };
}

function productPayload(name: string): Product {
  return { id: "x", brand: "", model: name, name, mpn: "", category: "Каталог", characteristics: {} } as Product;
}

class TestSource implements SourceAdapter {
  readonly name = "TEST";

  async search(product: Product): Promise<Offer[]> {
    return [
      {
        id: "test-offer",
        source: this.name,
        seller: this.name,
        title: product.name,
        mpn: product.mpn,
        price: 1_000,
        priceCondition: "Обычная цена",
        currency: "RUB",
        availability: "В наличии",
        warranty: "12 месяцев",
        condition: "new",
        match: "exact",
        url: "https://example.com/product",
        fetchedAt: new Date().toISOString(),
        demo: true,
      },
    ];
  }
}

const apps: ReturnType<typeof buildSearchApp>[] = [];
afterEach(async () => {
  vi.unstubAllGlobals();
  await Promise.all(apps.splice(0).map((app) => app.close()));
});

describe("search", () => {
  it("only starts the production NETLAB feed for the real app and cancels it on close", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("DISTRIBUTOR_SOURCES", "netlab");
    vi.stubEnv("NETLAB_TRANSPORT", "");
    vi.stubEnv("SOURCE_MONITOR_MINUTES", "0");
    vi.stubEnv("QUALITY_EVAL_DAYS", "0");
    const fetchImpl = vi.fn<typeof fetch>((_url, init) => new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(new Error("closed")));
    }));
    vi.stubGlobal("fetch", fetchImpl);
    try {
      const injected = buildSearchApp({ sources: [new TestSource()] });
      await injected.ready();
      await injected.close();
      expect(fetchImpl).not.toHaveBeenCalled();
      const app = buildSearchApp();
      await app.ready();
      await app.close();
      expect(fetchImpl).toHaveBeenCalledOnce();
      expect(fetchImpl.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("suggests live products from search engines", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("suggestqueries.google.com")) {
          return new Response(
            JSON.stringify(["мышь logitech", ["мышь logitech mx master 3s", "мышь logitech g102", "мышь logitech m185"]]),
            { status: 200, headers: { "Content-Type": "application/json" } },
          );
        }
        if (url.includes("duckduckgo.com") || url.includes("yandex.ru") || url.includes("icecat")) {
          return new Response(JSON.stringify(["q", []]), { status: 200, headers: { "Content-Type": "application/json" } });
        }
        return new Response("{}", { status: 404 });
      }),
    );
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const response = await app.inject({
      method: "POST",
      url: "/suggestions",
      payload: { query: "мышь Logitech" },
    });
    expect(response.statusCode).toBe(200);
    const products = response.json().products as Product[];
    expect(products.length).toBeGreaterThan(1);
    expect(products.some((item) => /master|g102|m185/i.test(item.name))).toBe(true);
    expect(products.every((item) => item.characteristics.источник !== undefined)).toBe(true);
  });

  it("suggests the wildcard pattern itself, without asking catalogue engines", async () => {
    const fetchSpy = vi.fn(async () => new Response("{}", { status: 404 }));
    vi.stubGlobal("fetch", fetchSpy);
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const response = await app.inject({ method: "POST", url: "/suggestions", payload: { query: "чернила эпсон С13Т673*4А" } });
    const products = response.json().products as Product[];
    expect(products).toHaveLength(1);
    expect(products[0]?.name).toBe("чернила эпсон С13Т673*4А");
    expect(products[0]?.characteristics.источник).toBe("typed");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("lists adapters and collects only the chosen sources", async () => {
    const other: SourceAdapter = {
      name: "Ozon",
      async search() {
        throw new Error("should not run");
      },
    };
    const app = buildSearchApp({ sources: [new TestSource(), other] });
    apps.push(app);
    const listed = await app.inject({ method: "GET", url: "/sources" });
    expect(listed.json()).toEqual({ sources: ["TEST", "Ozon"], disabledSources: [{ name: "DNS", reason: "Временно недоступен" }] });
    const created = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "MX Master", productId: "logitech-mx-master-3s-graphite", sources: ["TEST"] },
    });
    expect(created.statusCode).toBe(201);
    expect(created.json().sources.map((source: { source: string }) => source.source)).toEqual(["TEST"]);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const snapshot = await app.inject({ method: "GET", url: `/searches/${created.json().id}` });
    expect(snapshot.json()).toMatchObject({ status: "complete", offers: [{ source: "TEST" }] });
  });

  it("rejects a search when none of the requested sources exist", async () => {
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const response = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "MX Master", sources: ["NoSuchShop"] },
    });
    expect(response.statusCode).toBe(400);
  });

  it("rejects queries that are not IT equipment before any source is called", async () => {
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    for (const query of ["игрушки для детей", "Пылесос Samsung Jet 75"]) {
      const response = await app.inject({
        method: "POST",
        url: "/searches",
        payload: { query, product: productPayload(query) },
      });
      expect(response.statusCode).toBe(422);
      expect(response.json().error).toContain("IT-оборудование");
    }
  });

  it.each(["12400F", "i5-12400F", "процессор 12400F"])("normalizes typed CPU search %s before collecting", async (query) => {
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const response = await app.inject({ method: "POST", url: "/searches", payload: {
      query, product: { ...productPayload(query), characteristics: { источник: "typed" } },
    } });
    expect(response.statusCode).toBe(201);
    expect(response.json().product.category).toBe("Процессоры");
    expect(response.json().query).toBe(query);
  });

  it.each([
    ["302N494021", "302N494021"],
    ["302K994020", "302K994020"],
    ["Kyocera 302N494021", "302N494021"],
    ["TL-5120 оригинальный", "TL-5120"],
    ["Samsung 990 PRO 2ТБ", "990 PRO"],
    ["RTX 4060 8GB", "RTX 4060"],
    ["Lenovo Legion Go", "Legion Go"],
    ["12400F", "12400F"],
    ["i5-12400F", "i5-12400F"],
    ["процессор 12400F", "12400F"],
  ])("starts an exact lookup for %s without network enrichment", async (query, model) => {
    const fetchSpy = vi.fn(async () => new Response("{}", { status: 503 }));
    vi.stubGlobal("fetch", fetchSpy);
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    for (const payload of [
      { query },
      { query, product: { ...productPayload(query), characteristics: { источник: "typed" } } },
    ]) {
      const response = await app.inject({ method: "POST", url: "/searches", payload });
      expect(response.statusCode).toBe(201);
      expect(response.json()).toMatchObject({ query, product: { model, characteristics: { источник: "query" } } });
    }
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("still consults suggestions for a processor request with multiple models", async () => {
    const fetchSpy = vi.fn(async () => new Response("{}", { status: 503 }));
    vi.stubGlobal("fetch", fetchSpy);
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const response = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "процессор 12400F или 13400F" },
    });
    expect(response.statusCode).toBe(201);
    expect(fetchSpy).toHaveBeenCalled();
  });

  it("collects offers", async () => {
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const created = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "MX Master", productId: "logitech-mx-master-3s-graphite" },
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const snapshot = await app.inject({
      method: "GET",
      url: `/searches/${created.json().id}`,
    });
    expect(snapshot.json()).toMatchObject({ status: "complete", offers: [{ price: 1_000 }] });
  });

  it("exports collected offers to Excel", async () => {
    const app = buildSearchApp({ sources: [new TestSource()] });
    apps.push(app);
    const created = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "M185", productId: "logitech-m185-grey" },
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const response = await app.inject({
      method: "GET",
      url: `/searches/${created.json().id}/export.xlsx`,
    });
    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toContain("spreadsheetml");
    expect(response.rawPayload.byteLength).toBeGreaterThan(1_000);
  });

  it("keeps REAL Wildberries offers after POST created snapshot and SSE merge", async () => {
    const adapter = new McpMarketplaceAdapter(
      {
        callTool: async () => ({
          items: [
            {
              nm_id: 1_317_494_381,
              name: "Проводная игровая мышь G102 LightSync Black",
              brand: "Logitech",
              price_rub: 1_344,
            },
          ],
        }),
      },
      { name: "Wildberries", tool: "wb_search", host: "wildberries.ru", kind: "wb" },
    );
    const app = buildSearchApp({ sources: [adapter] });
    apps.push(app);
    const createdResponse = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "G102", productId: "logitech-g102-black" },
    });
    expect(createdResponse.statusCode).toBe(201);
    const created = createdResponse.json() as SearchSnapshot;
    expect(created.offers).toEqual([]);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const snapshotResponse = await app.inject({
      method: "GET",
      url: `/searches/${created.id}`,
    });
    const snapshot = snapshotResponse.json() as SearchSnapshot;
    const merged = mergeSnapshotOffers(created, snapshot);
    const wildberries = merged.offers.filter((offer) => offer.source === "Wildberries" && !offer.demo);
    expect(snapshot.status).toBe("complete");
    expect(wildberries.length).toBeGreaterThanOrEqual(1);
    expect(wildberries[0]).toMatchObject({
      source: "Wildberries",
      price: 1_344,
      demo: false,
    });
    const wiped = mergeSnapshotOffers(merged, created);
    expect(wiped.offers.filter((offer) => offer.source === "Wildberries" && !offer.demo)).toHaveLength(
      wildberries.length,
    );
  });

  it("keeps last good REAL Wildberries offers after a later 429", async () => {
    let fail = false;
    const adapter: SourceAdapter = {
      name: "Wildberries",
      async search(product) {
        if (fail) throw new Error("WB: лимит запросов. Подождите и повторите поиск.");
        return [
          {
            id: "wb-real-1",
            source: "Wildberries",
            seller: "WB",
            title: product.name,
            price: 1_344,
            priceCondition: "Публичная цена",
            currency: "RUB",
            availability: "В наличии",
            condition: "new",
            match: "probable",
            url: "https://www.wildberries.ru/catalog/1/detail.aspx",
            fetchedAt: new Date().toISOString(),
            demo: false,
          },
        ];
      },
    };
    const app = buildSearchApp({ sources: [adapter] });
    apps.push(app);
    const first = await app.inject({
      method: "POST",
      url: "/searches",
      payload: { query: "G102", productId: "logitech-g102-black" },
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const firstSnap = (await app.inject({
      method: "GET",
      url: `/searches/${first.json().id}`,
    })).json() as SearchSnapshot;
    expect(firstSnap.offers.filter((offer) => offer.source === "Wildberries" && !offer.demo)).toHaveLength(1);

    fail = true;
    const second = await app.inject({
      method: "POST",
      url: "/searches",
      // fresh: skip the 15-minute result cache, the source must really be asked again.
      payload: { query: "G102", productId: "logitech-g102-black", fresh: true },
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const secondSnap = (await app.inject({
      method: "GET",
      url: `/searches/${second.json().id}`,
    })).json() as SearchSnapshot;
    const reused = secondSnap.offers.filter((offer) => offer.source === "Wildberries" && !offer.demo);
    expect(reused).toHaveLength(1);
    expect(reused[0]).toMatchObject({ price: 1_344, demo: false });
    const wb = secondSnap.sources.find((source) => source.source === "Wildberries");
    expect(wb).toMatchObject({ status: "error" });
    expect(wb?.message).toMatch(/лимит запросов/);
    expect(wb?.message).toMatch(/последние удачные/);
  });
});

class RealTestSource extends TestSource {
  override async search(product: Product): Promise<Offer[]> {
    return (await super.search(product)).map((offer) => ({ ...offer, demo: false }));
  }
}

describe("price history", () => {
  it("skips demo-only searches", async () => {
    const app = buildSearchApp({ sources: [new TestSource()] });
    const product = { ...productPayload("Kingston KC3000 1TB"), brand: "Kingston", mpn: "SKC3000S/1024G", characteristics: { источник: "icecat" } };
    const snapshot = (await app.inject({ method: "POST", url: "/searches", payload: { query: product.name, product } })).json<SearchSnapshot>();
    for (let i = 0; i < 50; i += 1) {
      if ((await app.inject({ method: "GET", url: `/searches/${snapshot.id}` })).json<SearchSnapshot>().status === "complete") break;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect((await app.inject({ method: "GET", url: `/price-history?key=${snapshot.historyKey}` })).json<{ points: unknown[] }>().points).toEqual([]);
    await app.close();
  });

  it("records a point per completed real search and serves it by historyKey", async () => {
    const app = buildSearchApp({ sources: [new RealTestSource()] });
    const product = { ...productPayload("Kingston KC3000 1TB"), brand: "Kingston", mpn: "SKC3000S/1024G", characteristics: { источник: "icecat" } };
    for (let run = 0; run < 2; run += 1) {
      const created = await app.inject({ method: "POST", url: "/searches", payload: { query: product.name, product, fresh: true } });
      const snapshot = created.json<SearchSnapshot>();
      expect(snapshot.historyKey).toBe("mpn:skc3000s1024g");
      for (let i = 0; i < 50; i += 1) {
        const current = (await app.inject({ method: "GET", url: `/searches/${snapshot.id}` })).json<SearchSnapshot>();
        if (current.status === "complete") break;
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    }
    const history = await app.inject({ method: "GET", url: "/price-history?key=mpn:skc3000s1024g" });
    expect(history.json<{ points: unknown[] }>().points).toHaveLength(2);
    expect((await app.inject({ method: "GET", url: "/price-history" })).statusCode).toBe(400);
    await app.close();
  });
});
