import type { SourceAdapter } from "../../domain/source-adapter.js";
import { FallbackSourceAdapter } from "./fallback-source-adapter.js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CitilinkAgentAdapter, toCitilinkOffer } from "./citilink-agent-adapter.js";

const product = { id: "p", brand: "Kingston", model: "KC3000", name: "SSD Kingston KC3000 1TB", mpn: "SKC3000S/1024G", category: "SSD", characteristics: {} };
const item = {
  id: "1626492",
  title: "1ТБ SSD накопитель Kingston KC3000 SKC3000S/1024G M.2 2280, PCIe 4.0 x4, NVMe",
  url: "https://www.citilink.ru/product/ssd-nakopitel-kingston-kc3000-skc3000s-1024g-1626492/",
  price: 26_990,
  clubPrice: 26_700,
  inStock: true,
};

describe("Citilink office agent offers", () => {
  it("maps a tile to an exact, in-stock offer at the regular price", () => {
    const offer = toCitilinkOffer(item, product, "2026-10-13T00:00:00Z");
    expect(offer).toMatchObject({ source: "Ситилинк", price: 26_990, match: "exact", availability: "В наличии" });
    expect(offer?.priceCondition).toContain("клубная");
  });
  it("rejects links outside citilink product pages and empty prices", () => {
    expect(toCitilinkOffer({ ...item, url: "https://evil.example/product/1" }, product, "")).toBeUndefined();
    expect(toCitilinkOffer({ ...item, price: 0 }, product, "")).toBeUndefined();
  });
});


describe("Citilink office agent fallback", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    { body: { items: [], confirmedEmpty: true }, usesFallback: false },
    { body: { items: [] }, usesFallback: true },
    { body: { items: [], confirmedEmpty: true, cached: true }, usesFallback: true },
    { body: { items: [], confirmedEmpty: true, stale: true }, usesFallback: true },
    { body: { error: "unexpected response" }, usesFallback: true },
  ])("falls back only if an empty result is unconfirmed or old: $body", async ({ body, usesFallback }) => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json(body)));
    const offer = toCitilinkOffer(item, product, "2026-11-23T00:00:00Z");
    if (!offer) throw new Error("Expected a valid Citilink fixture");
    const fallback = vi.fn<SourceAdapter["search"]>().mockResolvedValue([offer]);
    const agent = new CitilinkAgentAdapter("http://office.test");
    const source = new FallbackSourceAdapter("Ситилинк", [agent, { name: "Ситилинк", search: fallback }]);
    await expect(source.search(product)).resolves.toHaveLength(usesFallback ? 1 : 0);
    expect(fallback).toHaveBeenCalledTimes(Number(usesFallback));
  });

  it("rejects a 200 from the agent without an items array", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ status: "ok" })));
    await expect(new CitilinkAgentAdapter("http://office.test").search(product)).rejects.toThrow(/некорректн/u);
  });
});
