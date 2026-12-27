import type { Offer, Product } from "@peremena/contracts";
import { describe, expect, it } from "vitest";

import { assessOffer } from "./offer-assessment.js";

function product(overrides: Partial<Product> = {}): Product {
  return {
    id: "p",
    name: "Картридж Pantum TL-5120",
    brand: "Pantum",
    model: "TL-5120",
    mpn: "TL-5120",
    category: "Картриджи",
    characteristics: {},
    ...overrides,
  } as Product;
}

function offer(title: string, overrides: Partial<Offer> = {}): Offer {
  return {
    id: title,
    source: "WB",
    seller: "Магазин",
    title,
    price: 1000,
    priceCondition: "Обычная цена",
    currency: "RUB",
    availability: "В наличии",
    condition: "new",
    match: "exact",
    url: "https://example.test/item",
    fetchedAt: new Date(0).toISOString(),
    demo: false,
    ...overrides,
  } as Offer;
}

describe("offer assessment", () => {
  it("reviews a choice of capacities even without a requested size and recognizes an equivalent GB label", () => {
    const drive = product({ name: "Samsung 990 PRO", category: "SSD", brand: "Samsung", model: "990 PRO", mpn: "" });
    expect(assessOffer(drive, offer("Samsung 990 PRO 1ТБ 2ТБ"), drive.name)?.assessment?.group).toBe("needs_review");
    expect(assessOffer(drive, offer("Samsung 990 PRO 2TB (2000 GB)"), drive.name + " 2ТБ")?.assessment?.group).toBe("match");
  });

  it("separates compatible consumables from general alternatives", () => {
    const row = assessOffer(product(), offer("Картридж совместимый Pantum TL-5120"), product().name);
    expect(row?.assessment?.compatible).toBe(true);
    expect(row?.match).toBe("analog");
  });

  it.each(["стекло для экрана", "накладки на стики", "Gamepad", "зарядное устройство", "док станция", "запасная батарея", "защитный кейс"])("rejects a console name followed by %s", (title) => {
    const device = product({ name: "Lenovo Legion Go", brand: "Lenovo", model: "Legion Go", category: "Игровые консоли", mpn: "" });
    expect(assessOffer(device, offer("Lenovo Legion Go " + title), device.name)).toBeNull();
  });

  it("distinguishes the standalone console from an accessory named after the model", () => {
    const console = product({ name: "Lenovo Legion Go", brand: "Lenovo", model: "Legion Go", category: "Игровые консоли", mpn: "" });
    for (const title of ["Lenovo Legion Go, черный чехол", "Для платы расширения жесткого диска Lenovo Legion Go SSD Аксессуар", "Lenovo Legion Go защитное стекло", "Lenovo Legion Go S 512 ГБ"]) {
      expect(assessOffer(console, offer(title), console.name), title).toBeNull();
    }
    expect(assessOffer(console, offer("Консоль Lenovo Legion Go 512 ГБ с чехлом"), console.name)?.assessment?.group).toBe("match");
  });

  it("does not present a refill bottle as a cartridge", () => {
    const query = "картридж 5120";
    const cartridge = product({ name: query, brand: "—", mpn: "", model: "5120", category: "Печать" });
    expect(assessOffer(cartridge, offer("Cactus CS-RK-TL-5120 Тонер черный флакон 100гр. (в компл. чип)"), query)).toBeNull();
    expect(assessOffer(cartridge, offer("Pantum Тонер-картридж TL-5120"), query)).not.toBeNull();
  });

  it.each(["1 ТБ 2 ТБ", "1TB/2TB", "1/2 ТБ", "1/2/4 ТБ", "2 ТБ, 1 ТБ, 2TB"])("asks to check the price of an SSD with options %s", (variants) => {
    const ssd = product({ name: "Samsung 990 PRO 2 ТБ", brand: "Samsung", model: "990 PRO", category: "SSD", mpn: "" });
    const row = assessOffer(ssd, offer(`SSD Samsung 990 PRO ${variants} NVMe`), ssd.name);
    expect(row?.assessment?.group).toBe("needs_review");
    expect(row?.assessment?.reasons.join(" ")).toContain("несколько объёмов");
    expect(row?.assessment?.reasons).not.toContain("Объём совпадает");
  });

  it("distinguishes repeated SSD capacity, incompatible capacity and a laptop RAM + SSD configuration", () => {
    const ssd = product({ name: "Samsung 990 PRO 2 ТБ", brand: "Samsung", model: "990 PRO", category: "SSD", mpn: "" });
    expect(assessOffer(ssd, offer("SSD Samsung 990 PRO 2ТБ (2TB)"), ssd.name)?.assessment?.group).toBe("match");
    expect(assessOffer(ssd, offer("SSD Samsung 990 PRO 1/4 ТБ"), ssd.name)).toBeNull();
    const laptop = product({ name: "Lenovo ThinkPad T14 512 ГБ", category: "Ноутбуки", model: "ThinkPad T14", brand: "Lenovo", mpn: "" });
    expect(assessOffer(laptop, offer("Lenovo ThinkPad T14 16 ГБ 512 ГБ"), laptop.name)?.assessment?.group).toBe("match");
  });

  it("matches separated Kyocera article blocks only with exact boundaries", () => {
    const part = product({ name: "Kyocera 302N494021", brand: "Kyocera", model: "302N494021", mpn: "302N494021", category: "Каталог" });
    expect(assessOffer(part, offer("Узел Kyocera 302N 494021"), part.name)?.assessment?.group).toBe("match");
    expect(assessOffer(part, offer("Узел Kyocera 302N 494021X"), part.name)).toBeNull();
  });

  it("matches an explicit original identity but does not claim authenticity", () => {
    const assessed = assessOffer(
      product(),
      offer("Оригинальный картридж Pantum TL-5120"),
      "картридж pantum tl-5120 оригинальный",
    );
    expect(assessed?.assessment).toEqual({
      group: "match",
      reasons: expect.arrayContaining([
        "Артикул совпадает",
        "Продавец указывает оригинальность; подлинность не проверена",
      ]),
    });
  });

  it("rejects compatibles for an explicit original request and ignores seller as manufacturer", () => {
    expect(
      assessOffer(
        product(),
        offer("Совместимый картридж NV Print TL-5120", { seller: "Официальный магазин Pantum" }),
        "оригинальный картридж Pantum TL-5120",
      ),
    ).toBeNull();
  });

  it("does not infer compatibility from the seller name", () => {
    expect(
      assessOffer(
        product(),
        offer("Оригинальный картридж Pantum TL-5120", { seller: "NV Print" }),
        "оригинальный картридж Pantum TL-5120",
      )?.assessment,
    ).toEqual({
      group: "match",
      reasons: expect.arrayContaining([
        "Артикул совпадает",
        "Продавец указывает оригинальность; подлинность не проверена",
      ]),
    });
  });

  it("treats a known compatible maker in the title as compatible even when it says original", () => {
    expect(
      assessOffer(
        product(),
        offer("Оригинальный картридж TL-5120 от NV Print"),
        "оригинальный картридж Pantum TL-5120",
      ),
    ).toBeNull();
  });

  it("keeps unknown origin for review rather than silently treating it as original", () => {
    const assessed = assessOffer(product(), offer("Картридж Pantum TL-5120"), "оригинальный Pantum TL-5120");
    expect(assessed?.assessment).toEqual({
      group: "needs_review",
      reasons: expect.arrayContaining(["Оригинальность не указана"]),
    });
  });

  it("rejects a different full article even when the digits coincide", () => {
    expect(assessOffer(product(), offer("Картридж Pantum DL-5120"), "Pantum TL-5120")).toBeNull();
    expect(assessOffer(product(), offer("Картридж Pantum TL-51200"), "Pantum TL-5120")).toBeNull();
    const mouse = product({ name: "Logitech G102", brand: "Logitech", model: "G102", mpn: "", category: "Мыши" });
    expect(assessOffer(mouse, offer("Мышь Logitech G1020"), mouse.name)).toBeNull();
    const ssd = product({ name: "SSD Kingston NV3", brand: "Kingston", model: "NV3", mpn: "", category: "SSD" });
    expect(assessOffer(ssd, offer("SSD Kingston NV30"), ssd.name)).toBeNull();
  });

  it("rejects spare parts for a device request", () => {
    const printer = product({
      name: "Принтер Pantum BM5100ADN",
      model: "BM5100ADN",
      mpn: "BM5100ADN",
      category: "Принтеры",
    });
    expect(assessOffer(printer, offer("Плата форматера для Pantum BM5100ADN"), printer.name)).toBeNull();
  });

  it("rejects conflicting capacity and sends absent capacity evidence to review", () => {
    const ssd = product({
      name: "SSD Kingston NV3 1 ТБ",
      brand: "Kingston",
      model: "NV3",
      mpn: "",
      category: "SSD",
    });
    expect(assessOffer(ssd, offer("SSD Kingston NV3 2 ТБ"), ssd.name)).toBeNull();
    expect(assessOffer(ssd, offer("SSD Kingston NV3"), ssd.name)?.assessment).toEqual({
      group: "needs_review",
      reasons: expect.arrayContaining(["Объём не указан"]),
    });
  });

  it("rejects conflicting pack quantity and reviews missing quantity", () => {
    const query = "Картридж Pantum TL-5120 упаковка 5 шт";
    expect(assessOffer(product(), offer("Картридж Pantum TL-5120 10 шт"), query)).toBeNull();
    expect(assessOffer(product(), offer("Картридж Pantum TL-5120"), query)?.assessment).toEqual({
      group: "needs_review",
      reasons: expect.arrayContaining(["Количество в комплекте не указано"]),
    });
  });

  it("uses selected product characteristics when the typed query omits capacity", () => {
    const ssd = product({
      name: "SSD Kingston NV3",
      brand: "Kingston",
      model: "NV3",
      mpn: "",
      category: "SSD",
      characteristics: { Объём: "1 ТБ" },
    });
    expect(assessOffer(ssd, offer("SSD Kingston NV3 2 ТБ"), "Kingston NV3")).toBeNull();
  });

  it("gives the explicit typed capacity precedence over stale selected-product capacity", () => {
    const ssd = product({
      name: "SSD Kingston NV3 2 ТБ",
      brand: "Kingston",
      model: "NV3",
      mpn: "",
      category: "SSD",
      characteristics: { Объём: "2 ТБ" },
    });
    expect(assessOffer(ssd, offer("SSD Kingston NV3 1 ТБ"), "Kingston NV3 1 ТБ")?.assessment?.group).toBe("match");
  });

  it("distinguishes RAM kit layout even when total capacity is equal", () => {
    const ram = product({
      name: "Kingston Fury Beast 2x16 GB",
      brand: "Kingston",
      model: "Fury Beast",
      mpn: "",
      category: "Оперативная память",
    });
    expect(assessOffer(ram, offer("Kingston Fury Beast 1x32 GB"), ram.name)).toBeNull();
    expect(assessOffer(ram, offer("Kingston Fury Beast 2x16 GB"), ram.name)?.assessment?.group).toBe("match");
  });

  it("keeps the selected RAM kit quantity when the typed query omits its layout", () => {
    const ram = product({
      name: "Kingston Fury Beast 2x16 GB",
      brand: "Kingston",
      model: "Fury Beast",
      mpn: "",
      category: "Оперативная память",
    });
    const query = "Kingston Fury Beast";

    expect(assessOffer(ram, offer("Kingston Fury Beast 1x32 GB"), query)).toBeNull();
    expect(assessOffer(ram, offer("Kingston Fury Beast 32 GB"), query)?.assessment).toEqual({
      group: "needs_review",
      reasons: expect.arrayContaining(["Количество в комплекте не указано"]),
    });
  });

  it("keeps the selected RAM kit quantity when the typed query only overrides total capacity", () => {
    const ram = product({
      name: "Kingston Fury Beast 2x16 GB",
      brand: "Kingston",
      model: "Fury Beast",
      mpn: "",
      category: "Оперативная память",
    });

    expect(assessOffer(ram, offer("Kingston Fury Beast 1x32 GB"), "Kingston Fury Beast 32 GB")).toBeNull();
  });

  it("lets an explicit typed RAM kit layout override the selected layout", () => {
    const ram = product({
      name: "Kingston Fury Beast 2x16 GB",
      brand: "Kingston",
      model: "Fury Beast",
      mpn: "",
      category: "Оперативная память",
    });

    expect(
      assessOffer(ram, offer("Kingston Fury Beast 1x32 GB"), "Kingston Fury Beast 1x32 GB")?.assessment?.group,
    ).toBe("match");
  });

  it("normalizes RAM kit total capacity and module quantity", () => {
    const ram = product({
      name: "Kingston Fury Beast 32 GB комплект 2 шт",
      brand: "Kingston",
      model: "Fury Beast",
      mpn: "",
      category: "Оперативная память",
    });
    expect(assessOffer(ram, offer("Kingston Fury Beast 2x16 GB комплект 2 шт"), ram.name)?.assessment?.group).toBe("match");
  });

  it("rejects conflicting toner yield and reviews an absent yield", () => {
    const query = "Картридж Pantum TL-5120 ресурс 3000 страниц";
    expect(assessOffer(product(), offer("Картридж Pantum TL-5120 6000 страниц"), query)).toBeNull();
    expect(assessOffer(product(), offer("Картридж Pantum TL-5120"), query)?.assessment).toEqual({
      group: "needs_review",
      reasons: expect.arrayContaining(["Ресурс не указан"]),
    });
    expect(assessOffer(product(), offer("Картридж Pantum TL-5120 ресурс 3000 страниц"), query)?.assessment?.group).toBe("match");
    expect(assessOffer(product(), offer("Картридж Pantum TL-5120 3000 страниц"), query)?.assessment?.group).toBe("match");
  });
});

describe("model named only among compatible devices", () => {
  it("sends «для Sharp AR-5015/5120» to review for «картридж 5120» and keeps «Картридж TL-5120»", async () => {
    const { productFromQuery } = await import("./product-from-query.js");
    const query = "картридж 5120";
    const product = productFromQuery(query, "query");
    const row = (title: string) => ({
      id: title, source: "NETLAB", seller: "NETLAB", title, price: 900, priceCondition: "", currency: "RUB" as const,
      availability: "В наличии", condition: "new" as const, match: "probable" as const, url: "https://www.netlab.ru/1",
      fetchedAt: "2026-10-29T00:00:00Z", demo: false,
    });
    expect(assessOffer(product, row("T2 AR-016T Тонер-картридж для Sharp AR-5015/5120/5316, черный"), query)?.assessment?.group).toBe("needs_review");
    expect(assessOffer(product, row("Картридж Pantum TL-5120 оригинальный"), query)?.assessment?.group).toBe("match");
  });
});

it("keeps K380 keyboards and excludes key parts unless requested", () => {
  const keyboard = product({ name: "Logitech K380", brand: "Logitech", model: "K380", mpn: "K380", category: "Клавиатуры" });
  const query = "Logitech K380";
  const accessory = "Замена совершенно новой клавишной колпачок для ключей ножничный зажим петля для Logitech K380 серая";
  expect(assessOffer(keyboard, offer(accessory), query)).toBeNull();
  expect(assessOffer(keyboard, offer("Колпачок для клавиатуры Logitech K380"), query)).toBeNull();
  expect(assessOffer(keyboard, offer("Клавиатура Logitech K380 с запасными колпачками"), query)).not.toBeNull();
  expect(assessOffer(keyboard, offer(accessory), "колпачок для Logitech K380")).not.toBeNull();
});
