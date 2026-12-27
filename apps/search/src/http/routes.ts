import type { Product, SearchSourcesResponse } from "@peremena/contracts";
import type { FastifyPluginAsync } from "fastify";

import { exportSearch } from "../application/export-service.js";
import type { SearchService } from "../application/search-service.js";
import { findProduct } from "../domain/catalog.js";
import { classifyQuery, isExplicitlyNonIt } from "../domain/it-scope.js";
import { isProductPayload, productFromQuery } from "../domain/product-from-query.js";
import { mergeUnderstanding, needsUnderstanding } from "../domain/query-understanding.js";
import { parseWildcardArticle, productForWildcard } from "../domain/wildcard-article.js";
import { isSourceDisabled, listDisabledSources } from "../domain/source-policy.js";
import { suggestLiveProducts } from "../infrastructure/suggest/live-suggest.js";
import type { PriceHistoryStore } from "../infrastructure/history/price-history-store.js";
import { fetchUnderstanding } from "../infrastructure/understanding-client.js";

const queryBodySchema = {
  type: "object",
  required: ["query"],
  additionalProperties: false,
  properties: {
    query: { type: "string", minLength: 2, maxLength: 300 },
  },
} as const;

function isDirectLookup(query: string, product: Product): boolean {
  const text = query.trim().toLowerCase();
  if (text === product.mpn.toLowerCase() && /[a-z]/u.test(text)) return true;
  const identity = text.replace(/\s+оригинальн(?:ый|ая|ые|ое)$/u, "");
  const branded = product.brand.toLowerCase() + " " + product.mpn.toLowerCase();
  if (/[a-z]/u.test(product.mpn.toLowerCase()) && (identity === product.mpn.toLowerCase() || identity === branded)) return true;
  if (product.category === "Игровые консоли" && /^(?:lenovo\s+)?legion go$/u.test(text)) return true;
  if (["SSD", "Видеокарты"].includes(product.category)
    && /^(?:(?:samsung|nvidia|amd|geforce|radeon)\s+)?(?:\d{3}\s+(?:pro|evo)|(?:rtx|gtx|rx)\s*\d{3,4}(?:\s+(?:ti|super|xt))?)\s+\d+\s*(?:gb|гб|tb|тб)$/u.test(text)) return true;
  const model = text.replace(/^процессор\s+|\s+процессор$/gu, "");
  return product.category === "Процессоры" && /^[a-z0-9-]+$/u.test(model)
    && /\d/u.test(model) && model === product.model.toLowerCase();
}

export const searchRoutes: FastifyPluginAsync<{
  searchService: SearchService;
  priceHistory?: PriceHistoryStore;
  mode: "demo" | "hybrid";
}> = async (app, options) => {
  const { searchService } = options;

  app.get("/health", async () => ({ status: "ok", service: "search", mode: options.mode }));

  app.get("/sources", async (): Promise<SearchSourcesResponse> => ({
    sources: searchService.listSources(),
    disabledSources: listDisabledSources(),
  }));

  app.post<{ Body: { query: string } }>(
    "/suggestions",
    { schema: { body: queryBodySchema } },
    async (request) => {
      // Catalogue engines would turn «С13Т673*4А» into one concrete article and lose the star;
      // offer the pattern itself so Enter searches every colour.
      if (parseWildcardArticle(request.body.query)) {
        const typed = productFromQuery(request.body.query, "query");
        return { products: [{ ...typed, characteristics: { источник: "typed" } }] };
      }
      return { products: await suggestLiveProducts(request.body.query) };
    },
  );

  app.post<{ Body: { query: string; productId?: string; product?: ProductLike; sources?: string[]; fresh?: boolean } }>(
    "/searches",
    {
      schema: {
        body: {
          type: "object",
          required: ["query"],
          additionalProperties: false,
          properties: {
            query: { type: "string", minLength: 2, maxLength: 300 },
            productId: { type: "string" },
            product: { type: "object", additionalProperties: true },
            sources: { type: "array", items: { type: "string", minLength: 1, maxLength: 80 }, maxItems: 32 },
            fresh: { type: "boolean" },
          },
        },
      },
    },
    async (request, reply) => {
      const selected = searchService.resolveSources(request.body.sources);
      if (selected.length === 0) {
        const error = request.body.sources?.some(isSourceDisabled)
          ? "DNS временно недоступен. Выберите другой источник."
          : request.body.sources?.length
            ? "Нет выбранных источников"
            : "Нет доступных источников для поиска";
        return reply.code(400).send({ error });
      }
      const payload = isProductPayload(request.body.product) ? request.body.product : undefined;
      const chosen =
        (payload && payload.characteristics.источник !== "typed" ? payload : undefined) ??
        (request.body.productId ? findProduct(request.body.productId) : undefined);
      // «С13Т673*4А»: shops get the fixed part, the pattern then keeps every matching article.
      const wildcard = chosen ? undefined : parseWildcardArticle(request.body.query);
      let product = wildcard
        ? productForWildcard(productFromQuery(wildcard.sourceQuery, "query"), wildcard)
        : chosen;
      if (!product) {
        const typed = productFromQuery(payload?.name ?? request.body.query, "query");
        const direct = isDirectLookup(request.body.query, typed) && classifyQuery(typed) === "ok";
        product = direct || payload ? typed : (await suggestLiveProducts(request.body.query, 1))[0] ?? typed;
        // Let the local AI read a long or unclear request.
        if (!direct && needsUnderstanding(request.body.query, product)) {
          const understanding = await fetchUnderstanding(request.body.query);
          if (understanding) product = mergeUnderstanding(product, understanding, request.body.query);
        }
      }
      // The typed query is what lands in the history, so it is judged as well as the chosen product.
      if (classifyQuery(product) !== "ok" || isExplicitlyNonIt(request.body.query)) {
        return reply.code(422).send({
          error: "Price Radar ищет только IT-оборудование и комплектующие. Уточните запрос: тип устройства, бренд или артикул.",
        });
      }
      return reply.code(201).send(searchService.start(request.body.query, product, request.body.sources, {
        ...(request.body.fresh ? { fresh: true } : {}),
      }));
    },
  );

  app.get<{ Params: { id: string } }>("/searches/:id", async (request, reply) => {
    const snapshot = searchService.get(request.params.id);
    return snapshot ?? reply.code(404).send({ error: "Поиск не найден" });
  });

  app.get<{ Params: { id: string } }>("/searches/:id/events", (request, reply) => {
    const snapshot = searchService.get(request.params.id);
    if (!snapshot) return reply.code(404).send({ error: "Поиск не найден" });

    reply.hijack();
    reply.raw.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    const send = (event: unknown) => {
      reply.raw.write(`data: ${JSON.stringify(event)}\n\n`);
    };
    send({ type: "snapshot", data: snapshot });
    const unsubscribe = searchService.subscribe(request.params.id, send);
    request.raw.on("close", unsubscribe);
    return reply;
  });

  app.get<{ Querystring: { key?: string } }>("/price-history", async (request, reply) => {
    const key = typeof request.query.key === "string" ? request.query.key.trim() : "";
    if (!key || key.length > 200) return reply.code(400).send({ error: "Не указан ключ товара" });
    return options.priceHistory?.get(key) ?? { key, points: [] };
  });

  app.get<{ Params: { id: string } }>("/searches/:id/export.xlsx", async (request, reply) => {
    const snapshot = searchService.get(request.params.id);
    if (!snapshot) return reply.code(404).send({ error: "Поиск не найден" });
    const file = await exportSearch(snapshot);
    return reply
      .header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
      .header("Content-Disposition", `attachment; filename="offers-${snapshot.id}.xlsx"`)
      .send(file);
  });
};

type ProductLike = Record<string, unknown>;
