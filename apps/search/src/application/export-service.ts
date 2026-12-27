import ExcelJS from "exceljs";

import { offerChannel, offerMatchGroup, type SearchSnapshot } from "@peremena/contracts";

export async function exportSearch(snapshot: SearchSnapshot): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "ПЕРЕМЕНА Price Radar";
  const sheet = workbook.addWorksheet("Предложения");
  sheet.columns = [
    { header: "Источник", key: "source", width: 20 },
    { header: "Продавец", key: "seller", width: 22 },
    { header: "Товар", key: "title", width: 48 },
    { header: "Артикул", key: "mpn", width: 18 },
    { header: "Совпадение", key: "match", width: 15 },
    { header: "Цена, ₽", key: "price", width: 14 },
    { header: "Проверка цены", key: "priceAnomaly", width: 20 },
    { header: "Условие цены", key: "priceCondition", width: 22 },
    { header: "Наличие", key: "availability", width: 16 },
    { header: "Доставка", key: "delivery", width: 28 },
    { header: "Гарантия", key: "warranty", width: 16 },
    { header: "Ссылка", key: "url", width: 45 },
    { header: "Получено", key: "fetchedAt", width: 25 },
    { header: "Демо", key: "demo", width: 10 },
    { header: "Группа проверки", key: "assessmentGroup", width: 22 },
    { header: "Причины проверки", key: "assessmentReasons", width: 48 },
    { header: "Проверка карточки", key: "verification", width: 40 },
    { header: "Тип поставщика", key: "channel", width: 16 },
    { header: "Модель", key: "modelKey", width: 16 },
    { header: "Цена за шт., ₽", key: "unitPrice", width: 14 },
    { header: "Свежесть данных", key: "freshness", width: 28 },
    { header: "Регион", key: "region", width: 24 },
  ];
  sheet.getRow(1).font = { bold: true };
  sheet.autoFilter = "A1:V1";
  sheet.views = [{ state: "frozen", ySplit: 1 }];

  for (const offer of snapshot.offers) {
    sheet.addRow({
      ...offer,
      mpn: offer.mpn ?? "не указан",
      delivery: offer.delivery ?? "неизвестно",
      warranty: offer.warranty ?? "не указана",
      priceAnomaly: offer.priceAnomaly ? "Цена под сомнением" : "",
      verification: offer.verification?.note ?? "",
      channel: offerChannel(offer) === "distributor" ? "Дистрибутор" : "Маркетплейс",
      demo: offer.demo ? "Да" : "Нет",
      assessmentGroup:
        offerMatchGroup(offer) === "review"
          ? "Требует уточнения"
          : offer.assessment?.group === "match"
            ? "Основная группа"
            : "",
      assessmentReasons: offer.assessment?.reasons.join("; ") ?? "",
      modelKey: offer.modelKey ?? "",
      unitPrice: offer.unitPrice ?? "",
      freshness: offer.freshness === "fallback" ? "Предыдущий ответ источника"
        : offer.freshness === "cached" ? "Из кеша" : offer.freshness === "collected" ? "Текущий сбор" : "Не указана",
      region: offer.region ?? "Не указан источником",
    });
  }

  const data = await workbook.xlsx.writeBuffer();
  return Buffer.from(data);
}
