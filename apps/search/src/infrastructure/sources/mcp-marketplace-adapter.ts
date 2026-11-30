import { createHash } from "node:crypto";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import type { MatchKind, Offer, Product } from "@peremena/contracts";

import {
  assessMarketplaceOfferRelevance,
  categorySelfTokens,
  hasSelfCategory,
  productIdentityTokens,
  tokensIn,
} from "../../domain/marketplace-relevance.js";
import { isUnrequestedConsumablePart } from "../../domain/consumable-parts.js";
import { isOfferInItScope } from "../../domain/it-scope.js";
import { assessOffer } from "../../domain/offer-assessment.js";
import { wildcardArticleOf } from "../../domain/wildcard-article.js";
import { OFFERS_PER_SOURCE, type SourceAdapter, withRawFound } from "../../domain/source-adapter.js";
import { assertWbCatalogAllowed, noteWbRateLimited, presentWbRateLimited } from "./wb-rate-limit.js";

// The relevance rules moved to the domain layer; re-exported so existing imports keep working.
export { assessMarketplaceOfferRelevance, productIdentityTokens };

type JsonObject = Record<string, unknown>;

export type MarketplaceKind =
  | "wb"
  | "yandex"
  | "ozon"
  | "dns"
  | "megamarket"
  | "citilink"
  | "avito"
  | "aliexpress";

interface MarketplaceSource {
  name: string;
  tool: string;
  host: string;
  kind: MarketplaceKind;
}

/** WB dest for Moscow; required by wb_search for valid prices/stocks. */
export const WB_DEFAULT_DEST = "-1257786";

/** Avito `/all` (вся Россия). MCP default AVITO_LOCATION_ID is Moscow 637640. */
export const AVITO_LOCATION_ALL = "660311";

/** Avito «Товары для компьютера» — slug `/tovary_dlya_kompyutera`. */
export const AVITO_CATEGORY_COMPUTER = "101";

/** One extra Avito page only when the first page is this small. */
const AVITO_SMALL_PAGE = 5;

export function avitoCategoryId(product?: Product): string | undefined {
  if (!product) return undefined;
  const category = product.category.trim().toLocaleLowerCase("ru");
  if (category.includes("мыш") || category.includes("клавиатур")) return AVITO_CATEGORY_COMPUTER;
  return undefined;
}

/**
 * ru-marketplace-mcp 2.4.2 tool args. Extra keys raise Pydantic
 * unexpected_keyword_argument (extra='forbid' on FastMCP validate_call).
 * Avito accepts query, page, location_id, category_id.
 */
export function marketplaceToolArguments(
  kind: MarketplaceKind,
  query: string,
  options?: { page?: number; product?: Product },
): JsonObject {
  const page = options?.page ?? 1;
  switch (kind) {
    case "wb":
      return { query, dest: WB_DEFAULT_DEST, page: 1 };
    case "yandex":
      return { query, page: 1, limit: OFFERS_PER_SOURCE };
    case "ozon":
      return { query, page: 1 };
    case "avito": {
      const args: JsonObject = { query, page, location_id: AVITO_LOCATION_ALL };
      const categoryId = avitoCategoryId(options?.product);
      if (categoryId) args.category_id = categoryId;
      return args;
    }
    case "dns":
    case "megamarket":
    case "citilink":
    case "aliexpress":
      return { query };
  }
}

const cdpWarmupHost: Record<MarketplaceKind, string> = {
  wb: "wildberries.ru",
  yandex: "market.yandex.ru",
  ozon: "ozon.ru",
  dns: "dns-shop.ru",
  megamarket: "megamarket.ru",
  citilink: "citilink.ru",
  avito: "avito.ru",
  aliexpress: "aliexpress.ru",
};

/**
 * Admin-facing text. Managers never see this: gateway presentSnapshot
 * strips source.message. Do not retry 429/Qrator/cdp_blocked here —
 * MCP already retries Yandex 302 and forbids HTTP-status retries on WB.
 */
export function presentMarketplaceError(kind: MarketplaceKind, raw: string): string {
  const parsed = parseConnectorError(raw);
  const body = parsed?.message ?? raw;
  if (kind === "wb" && isAntibotTransportError(body)) {
    if (/\b403\b/.test(body) && !/\b429\b/.test(body)) {
      if (!/не мусорный fallback/i.test(body)) noteWbRateLimited();
      return presentWbCatalogUnavailable(body);
    }
    if (!/^(WB rate-limited|WB: лимит)/i.test(body)) noteWbRateLimited();
    return presentWbRateLimited(body);
  }
  if (kind === "avito" && isAvitoPowError(body)) {
    const handoff = body.match(/handoff_expires_at[=: ]\S+/i)?.[0];
    return (
      "Avito HTTP 439 (firewallPow / PoW) на js/items — срыв уже прогретой сессии, " +
      "не вечный блок DC-IP. MCP греет curl-сессию и на JSON 439 делает один локальный firewallPow. Не долбить. " +
      (handoff
        ? `Вкладка оставлена для VNC (${handoff}). Пройти PoW в headed Chrome и повторить поиск один раз.`
        : "Если в VNC на вкладке avito.ru виден PoW — пройти и повторить поиск один раз.")
    );
  }
  if (kind === "yandex" && /challenge_required|SmartCaptcha/i.test(raw)) {
    const until = raw.match(/"handoff_expires_at"\s*:\s*"([^"]+)"/)?.[1];
    return (
      "Яндекс Маркет показал SmartCaptcha в headed Chrome. " +
      (until
        ? `Вкладка с проверкой оставлена до ${until}: VNC (ssh -L 5901:127.0.0.1:5901, docs/CHROME_VNC.md) — пройти проверку и повторить тот же поиск.`
        : "VNC (ssh -L 5901:127.0.0.1:5901, docs/CHROME_VNC.md): открыть market.yandex.ru в chrome-headed, пройти проверку и повторить поиск.")
    );
  }
  if (kind === "yandex" && /http 302|\b302\b/i.test(body)) {
    return (
      "Яндекс 302 без окна проверки (тихий редирект на /showcaptcha). HTTP-транспорт куки Chrome не видит, " +
      "поэтому прогрев в VNC его не лечит: нужен YANDEX_TRANSPORT=cdp у marketplace-mcp."
    );
  }
  if (kind === "megamarket" && isMegamarketWafError(body)) {
    return `Мегамаркет HTTP 405 (nginx WAF/антибот). Не долбить поиск. ${vncWarmupHint(kind)}`;
  }
  if (isAntibotTransportError(body)) {
    return `${body} ${vncWarmupHint(kind)}`;
  }
  if (parsed?.message) return parsed.message;
  return raw;
}

export function vncWarmupHint(kind: MarketplaceKind): string {
  return (
    `Повтор поиска блок не снимает. VNC: ssh -L 5901:127.0.0.1:5901, ` +
    `открыть ${cdpWarmupHost[kind]} в headed Chrome профиля chrome-headed ` +
    `(см. docs/CHROME_VNC.md).`
  );
}

/** Avito 439 = firewallPow (not captcha, not 429). Do not solve PoW. */
export function isAvitoPowError(raw: string): boolean {
  return /http 439|439 firewall|firewallpow|firewall.?pow/i.test(raw);
}

/** Megamarket nginx 405 is WAF, not a retryable method mismatch. */
export function isMegamarketWafError(raw: string): boolean {
  return /http 405|405 nginx|method not allowed/i.test(raw);
}

/** Firewall / CDP / Qrator / ServicePipe / WB 429 / Avito 439 / WAF 405 — do not retry. */
export function isAntibotTransportError(raw: string): boolean {
  return (
    isAvitoPowError(raw) ||
    isMegamarketWafError(raw) ||
    /429|rate-limited|лимит запросов|cdp_blocked|qrator|servicepipe|cloudflare|firewallcaptcha|firewall|проблема с ip|execution context was destroyed|navblocked|handoff_expires_at|http 403|\b403\b|не мусорный fallback|http 302|\b302\b|http 401|401 |html doctype|text\/html|<!doctype|x5sec|punish\?|login.?wall/i.test(
      raw,
    )
  );
}

/** HTTP fallback for WB only when MCP itself is down — not after a live empty catalog. */
export function isMcpUnavailableError(raw: string): boolean {
  return /connection refused|econnrefused|enotfound|mcp.*unavailable|fetch failed|socket hang up|econnreset|network error/i.test(
    raw,
  );
}

/**
 * Streamable HTTP session died on the server (restart/rebuild) while search still
 * holds the old mcp-session-id. SDK surfaces it as StreamableHTTPError with -32600.
 */
export function isMcpSessionLostError(error: unknown): boolean {
  const raw = error instanceof Error ? error.message : String(error);
  return /session not found|error code.?-32600|"code"\s*:\s*-32600/i.test(raw);
}

/**
 * MCP 2.4.2 wb_search: v9 403/empty → search-goods.wildberries.ru id-list
 * (`fallback: true` in logs, warning on meta). That list is stale and is not
 * the search.aspx SERP. One HTTP catalog attempt is allowed; do not map junk
 * as «отсеяны по модели».
 */
/** Thrown on stale search-goods miss; keep phrases for isWbStaleCatalogMiss. */
export const WB_STALE_CATALOG_MISS = "WB: каталог недоступен, чужая категория.";

export const WB_CATALOG_UNAVAILABLE_403 = "WB: каталог недоступен (403).";

export function isWbStaleCatalogMiss(raw: string): boolean {
  return /search-goods fallback|карточки чужой категории|каталог MCP недоступен|каталог недоступен, чужая категория/i.test(
    raw,
  );
}

export function presentWbCatalogUnavailable(raw?: string): string {
  if (raw && /не мусорный fallback/i.test(raw)) return WB_CATALOG_UNAVAILABLE_403;
  return WB_CATALOG_UNAVAILABLE_403;
}

/** One pause before a single Avito 439 retry. MCP already navigates avito.ru/. */
export function avitoPowRetryDelayMs(): number {
  const raw = Number(process.env.AVITO_POW_RETRY_MS);
  return Number.isFinite(raw) && raw >= 0 ? raw : 2_500;
}

function parseConnectorError(raw: string): { message?: string } | undefined {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{")) return undefined;
  try {
    const value: unknown = JSON.parse(trimmed);
    if (!isObject(value)) return undefined;
    const message = typeof value.message === "string" ? value.message : undefined;
    return message ? { message } : undefined;
  } catch {
    return undefined;
  }
}

export interface MarketplaceToolCaller {
  callTool(name: string, args: JsonObject): Promise<JsonObject>;
}

export class MarketplaceMcpClient implements MarketplaceToolCaller {
  private client?: Client;
  private connection?: Promise<Client>;
  private sessionEpoch = 0;

  constructor(
    private readonly endpoint: string,
    private readonly token: string,
    private readonly tenant: string,
  ) {}

  async callTool(name: string, args: JsonObject): Promise<JsonObject> {
    const epoch = this.sessionEpoch;
    try {
      return await this.invoke(name, args);
    } catch (error) {
      if (!isMcpSessionLostError(error)) throw error;
      // Parallel source calls share this client; only one resets per epoch.
      if (epoch === this.sessionEpoch) {
        this.sessionEpoch += 1;
        await this.reset();
      } else {
        await this.connect();
      }
      return await this.invoke(name, args);
    }
  }

  private async invoke(name: string, args: JsonObject): Promise<JsonObject> {
    const client = await this.connect();
    const result = await client.callTool({ name, arguments: args });
    if (result.isError) {
      const message = extractText(result.content) ?? `MCP tool ${name} завершился ошибкой`;
      throw new Error(message);
    }
    if (isObject(result.structuredContent)) return result.structuredContent;
    const text = extractText(result.content);
    if (!text) throw new Error(`MCP tool ${name} вернул пустой ответ`);
    const parsed: unknown = JSON.parse(text);
    if (!isObject(parsed)) throw new Error(`MCP tool ${name} вернул неверный формат`);
    return parsed;
  }

  private connect(): Promise<Client> {
    if (this.client) return Promise.resolve(this.client);
    if (!this.connection) {
      this.connection = this.open().catch((error) => {
        delete this.connection;
        throw error;
      });
    }
    return this.connection;
  }

  private async reset(): Promise<void> {
    const stale = this.client;
    delete this.client;
    delete this.connection;
    if (!stale) return;
    try {
      await stale.close();
    } catch {
      // Stale transport may already be dead after marketplace-mcp restart.
    }
  }

  private async open(): Promise<Client> {
    const client = new Client({ name: "peremena-price-radar", version: "0.1.0" });
    const transport = new StreamableHTTPClientTransport(new URL(this.endpoint), {
      requestInit: {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "X-MCP-Tenant": this.tenant,
        },
      },
    });
    // SDK 1.29 transport types are not exactOptionalPropertyTypes-clean,
    // although the runtime transport implements the expected interface.
    await client.connect(transport as unknown as Parameters<Client["connect"]>[0]);
    this.client = client;
    return client;
  }
}

const ARTICLE_RETRY_TIMEOUT_MS = 20_000;
const AVITO_EXTRA_PAGE_TIMEOUT_MS = 20_000;

type OptionalFetch = {
  signal: AbortSignal;
  rankOffers?: (left: Offer, right: Offer) => number;
};

async function withOptionalDeadline<T>(signal: AbortSignal | undefined, work: () => Promise<T>): Promise<T> {
  if (!signal) return work();
  signal.throwIfAborted();
  let onAbort: () => void = () => undefined;
  const deadline = new Promise<never>((_resolve, reject) => {
    onAbort = () => reject(new Error("Дополнительный запрос не ответил вовремя."));
    signal.addEventListener("abort", onAbort, { once: true });
  });
  try {
    return await Promise.race([work(), deadline]);
  } finally {
    signal.removeEventListener("abort", onAbort);
  }
}

export class McpMarketplaceAdapter implements SourceAdapter {
  readonly name: string;

  constructor(
    private readonly client: MarketplaceToolCaller,
    private readonly source: MarketplaceSource,
  ) {
    this.name = source.name;
  }

  async search(product: Product, signal?: AbortSignal, query = product.name): Promise<Offer[]> {
    const leftover: JsonObject[] = [];
    const attempted = new Set<string>();
    let offers = await this.collect(product, leftover, attempted, signal);
    const article = product.mpn.trim();
    const retryEligible = (this.source.kind === "ozon" || this.source.kind === "aliexpress")
      && !signal?.aborted && !wildcardArticleOf(product)
      && /^[A-Z0-9][A-Z0-9-]{4,39}$/iu.test(article) && /[A-Z]/iu.test(article) && /[0-9]/u.test(article)
      && !attempted.has(article.toLocaleLowerCase("ru"));
    if (retryEligible) {
      const isExactMatch = (offer: Offer) => {
        if (offer.match !== "exact" || !isOfferInItScope(product, offer) || isUnrequestedConsumablePart(offer, query)) return false;
        const assessed = assessOffer(product, offer, query);
        return assessed?.assessment?.group === "match" && assessed.match === "exact";
      };
      if (!offers.some(isExactMatch)) {
        const matches = new Map<Offer, boolean>();
        const priority = (offer: Offer) => {
          if (!matches.has(offer)) matches.set(offer, isExactMatch(offer));
          return Number(matches.get(offer));
        };
        const rankOffers = (left: Offer, right: Offer) => priority(right) - priority(left) || preferRelevantOffers(left, right);
        const retryItems: JsonObject[] = [];
        const retryTimeout = AbortSignal.timeout(ARTICLE_RETRY_TIMEOUT_MS);
        const retrySignal = signal ? AbortSignal.any([signal, retryTimeout]) : retryTimeout;
        try {
          const additional = await this.fetchOptionalOffers(article, product, retryItems, 1, { signal: retrySignal, rankOffers });
          leftover.push(...retryItems);
          offers = mergeUniqueOffers(offers, additional).sort(rankOffers).slice(0, OFFERS_PER_SOURCE);
          console.info(JSON.stringify({ msg: "marketplace_article_retry", source: this.source.kind, returned: additional.length }));
        } catch (error) {
          console.info(JSON.stringify({ msg: "marketplace_article_retry", source: this.source.kind, status: "failed" }));
          if (!offers.length && !leftover.length) {
            throw new Error(presentMarketplaceError(this.source.kind, error instanceof Error ? error.message : String(error)));
          }
        }
      }
    }
    const seen = new Set(leftover.map((item) => String(item.id ?? item.url ?? item.link ?? JSON.stringify(item))));
    if (offers.length === 0 && seen.size > 0 && this.source.kind !== "citilink") {
      // The shop answered; none of its rows is the requested model.
      throw new Error(`${this.source.name}: нет подходящих карточек (${seen.size} отсеяны).`);
    }
    return withRawFound(offers, seen.size);
  }

  private async fetchOptionalOffers(
    query: string, product: Product, items: JsonObject[], page: number, options: OptionalFetch,
  ): Promise<Offer[]> {
    return withOptionalDeadline(options.signal, () => this.fetchMappedOffers(query, product, items, () => undefined, page, options));
  }

  private async collect(product: Product, leftover: JsonObject[], attempted: Set<string>, signal?: AbortSignal): Promise<Offer[]> {
    try {
      if (this.source.kind === "wb") assertWbCatalogAllowed();
      const queries = marketplaceSearchQueries(product, this.source.kind);
      // WB/Avito: title first, then one brand+model. Extra MPN variants
      // double-hit the catalog/API (WB 429, Avito 439).
      const limit =
        this.source.kind === "wb" || this.source.kind === "avito"
          ? Math.min(2, queries.length)
          : queries.length;
      let wbHealthyItems = 0;
      let avitoPowRetried = false;
      for (let index = 0; index < limit; index += 1) {
        if (this.source.kind === "avito" || this.source.kind === "citilink") signal?.throwIfAborted();
        const query = queries[index]!;
        attempted.add(query.toLocaleLowerCase("ru"));
        try {
          const before = leftover.length;
          const offers = await this.fetchMappedOffers(query, product, leftover, (count) => {
            if (this.source.kind === "wb") wbHealthyItems += count;
          });
          const pageItems = leftover.length - before;
          if (offers.length > 0) {
            if (
              this.source.kind === "avito" &&
              !signal?.aborted &&
              offers.length < 12 &&
              pageItems > 0 &&
              pageItems <= AVITO_SMALL_PAGE
            ) {
              const pageTimeout = AbortSignal.timeout(AVITO_EXTRA_PAGE_TIMEOUT_MS);
              const pageSignal = signal ? AbortSignal.any([signal, pageTimeout]) : pageTimeout;
              const pageRows: JsonObject[] = [];
              const started = performance.now();
              try {
                const more = await this.fetchOptionalOffers(query, product, pageRows, 2, { signal: pageSignal });
                leftover.push(...pageRows);
                return mergeUniqueOffers(offers, more).slice(0, OFFERS_PER_SOURCE);
              } catch {
                console.info(JSON.stringify({
                  msg: "avito_extra_page_skipped", ms: Math.round(performance.now() - started),
                  outcome: pageSignal.aborted ? "deadline" : "upstream_error", retained: offers.length,
                }));
              }
            }
            return offers;
          }
          if ((this.source.kind === "wb" || this.source.kind === "avito") && index + 1 < limit) {
            continue;
          }
          if (this.source.kind === "wb") {
            throw new Error(
              wbHealthyItems === 0
                ? "WB: пустой ответ каталога. Повторите поиск."
                : `WB: нет подходящих карточек (${wbHealthyItems} отсеяны).`,
            );
          }
        } catch (error) {
          const raw = error instanceof Error ? error.message : String(error);
          if (this.source.kind === "avito" && !signal?.aborted && isAvitoPowError(raw) && !avitoPowRetried) {
            // MCP 2.4.2 has no extra 439 flag: avito_search already opens
            // avito.ru/ then fetch(js/items). One more shot reuses warmed cookies.
            avitoPowRetried = true;
            this.logMap(query, [], []);
            const wait = avitoPowRetryDelayMs();
            if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
            signal?.throwIfAborted();
            const offers = await this.fetchMappedOffers(query, product, leftover, () => undefined);
            if (offers.length > 0) return offers;
            throw new Error("Avito: пустой ответ после повторного avito_search. Повторите поиск один раз.");
          }
          if (isAntibotTransportError(raw) || !isRetryableEmptySearch(raw)) throw error;
          this.logMap(query, [], []);
        }
      }
      if (this.source.kind === "citilink") {
        const cardOffers = await this.fetchCitilinkCards(leftover, product, signal);
        if (cardOffers.length > 0) return cardOffers;
        if (leftover.length === 0) {
          throw new Error("Ситилинк: пустой каталог после живого ответа MCP. Повторите поиск один раз.");
        }
      }
      return [];
    } catch (error) {
      const raw = error instanceof Error ? error.message : String(error);
      throw new Error(presentMarketplaceError(this.source.kind, raw));
    }
  }

  private async fetchMappedOffers(
    query: string,
    product: Product,
    leftover: JsonObject[],
    noteItems: (count: number) => void,
    page = 1,
    optional?: OptionalFetch,
  ): Promise<Offer[]> {
    const payload = await this.client.callTool(
      this.source.tool,
      marketplaceToolArguments(this.source.kind, query, { page, product }),
    );
    optional?.signal.throwIfAborted();
    const blocked = marketplacePayloadBlockReason(payload);
    if (blocked) throw new Error(blocked);
    const items = marketplacePayloadItems(payload);
    if (this.source.kind === "wb" && isWbStaleCatalogPayload(payload, items, product)) {
      this.logMap(query, items, []);
      throw new Error(WB_STALE_CATALOG_MISS);
    }
    leftover.push(...items);
    noteItems(items.length);
    const offers = mergeUniqueOffers([], this.mapItems(items, product, optional?.rankOffers));
    this.logMap(query, items, offers);
    return offers;
  }

  private mapItems(items: JsonObject[], product: Product, rankOffers = preferRelevantOffers): Offer[] {
    return items
      .map((item, index) => this.toOffer(item, product, index))
      .filter((offer): offer is Offer => offer !== undefined)
      .sort(rankOffers)
      .slice(0, OFFERS_PER_SOURCE);
  }

  private logMap(query: string, items: JsonObject[], offers: Offer[]): void {
    const mappedTitles = new Set(offers.map((offer) => offer.title));
    const droppedTitles = items
      .map((item) => firstString(item.title, item.name))
      .filter((title): title is string => typeof title === "string" && !mappedTitles.has(title))
      .slice(0, 28);
    console.info(
      JSON.stringify({
        msg: "marketplace_map",
        source: this.source.kind,
        tool: this.source.tool,
        query,
        items: items.length,
        mapped: offers.length,
        dropped: Math.max(0, items.length - offers.length),
        ...(droppedTitles.length > 0 ? { dropped_titles: droppedTitles } : {}),
      }),
    );
  }

  private async fetchCitilinkCards(items: JsonObject[], product: Product, signal?: AbortSignal): Promise<Offer[]> {
    const urls = citilinkIdentityUrls(items, product);
    const offers: Offer[] = [];
    for (const url of urls.slice(0, 3)) {
      if (signal?.aborted) break;
      try {
        const payload = await withOptionalDeadline(signal, () => this.client.callTool("citilink_card", { product_url: url }));
        const offer = this.toOffer(
          {
            ...payload,
            url: firstString(payload.url) ?? url,
          },
          product,
          offers.length,
        );
        if (offer) offers.push(offer);
      } catch {
        // Card miss is not a source error: search already returned a payload.
      }
    }
    this.logMap("citilink_card", urls.map((url) => ({ url })), offers);
    return offers.sort(preferRelevantOffers).slice(0, OFFERS_PER_SOURCE);
  }

  private toOffer(item: JsonObject, product: Product, index: number): Offer | undefined {
    const title = firstString(item.title, item.name);
    const price = marketplaceItemPrice(item);
    if (!title || price === undefined) return undefined;
    const offerMpn = firstString(item.mpn, item.article, item.vendor_code);
    const explicitUrl = firstString(item.url, item.link, item.product_url);
    const offerBrand = firstString(item.brand, item.brand_name);
    const offerEntity = firstString(item.entity, item.subject, item.subj_name, item.subject_name);
    const sellerHint = isObject(item.seller)
      ? firstString(item.seller.name)
      : firstString(item.seller, item.supplier);
    const relevance = assessMarketplaceOfferRelevance(
      offerEntity ? `${title} ${offerEntity}` : title,
      offerMpn,
      explicitUrl,
      product,
      this.source.kind,
      offerBrand,
      sellerHint,
    );
    if (relevance.kind === "drop") return undefined;
    const oldPrice = firstPrice(
      item.price_old_rub,
      item.price_original_rub,
      item.price_original,
    );
    const sourceId =
      firstString(item.nm_id, item.sku, item.product_id, item.id, item.offer_id) ?? String(index);
    const url = relevance.rejectUrl
      ? marketplaceSearchUrl(this.source, product)
      : offerUrl(this.source, item, sourceId, product);
    const match =
      relevance.kind === "weak" || relevance.rejectUrl
        ? "doubtful"
        : matchKind(title, offerMpn, product);
    const inStock = firstBoolean(item.in_stock, item.is_available);
    const delivery = firstString(item.delivery);
    const region = firstString(item.region, item.city, this.source.kind === "avito" ? item.location : undefined);
    const imageUrl = marketplaceImageUrl(item);
    const digest = createHash("sha256")
      .update(`${this.source.name}:${sourceId}:${price}`)
      .digest("hex")
      .slice(0, 10);
    const mappedMpn =
      offerMpn ?? (match === "exact" || match === "probable" ? product.mpn : undefined);

    return {
      id: `${this.source.kind}-${digest}`,
      source: this.source.name,
      seller: sellerHint ?? this.source.name,
      title,
      ...(mappedMpn ? { mpn: mappedMpn } : {}),
      price,
      ...(oldPrice !== undefined && oldPrice > price ? { oldPrice } : {}),
      priceCondition: marketplacePriceCondition(item, this.source.kind),
      currency: "RUB",
      availability:
        this.source.kind === "dns" && firstString(item.availability_text)
          ? firstString(item.availability_text)!
          : inStock === true ? "В наличии" : inStock === false ? "Нет в наличии" : firstString(item.stock) ?? "Неизвестно",
      ...(delivery ? { delivery } : {}),
      ...(region ? { region: region.slice(0, 120) } : {}),
      condition: "new",
      match,
      url,
      ...(imageUrl ? { imageUrl } : {}),
      fetchedAt: new Date().toISOString(),
      demo: false,
    };
  }
}

export function createMarketplaceSourcesFromEnv(): SourceAdapter[] {
  const endpoint = process.env.MARKETPLACE_MCP_URL;
  const token = process.env.MARKETPLACE_MCP_TOKEN;
  const tenant = process.env.MARKETPLACE_MCP_TENANT;
  if (!endpoint || !token || !tenant) return [];
  const sources: MarketplaceSource[] = [
    { name: "Wildberries", tool: "wb_search", host: "wildberries.ru", kind: "wb" },
    { name: "Яндекс Маркет", tool: "yandex_search", host: "market.yandex.ru", kind: "yandex" },
    { name: "Ozon", tool: "ozon_search", host: "ozon.ru", kind: "ozon" },
    { name: "DNS", tool: "dns_search", host: "dns-shop.ru", kind: "dns" },
    { name: "Мегамаркет", tool: "megamarket_search", host: "megamarket.ru", kind: "megamarket" },
    { name: "Ситилинк", tool: "citilink_search", host: "citilink.ru", kind: "citilink" },
    { name: "Авито", tool: "avito_search", host: "avito.ru", kind: "avito" },
    { name: "AliExpress", tool: "aliexpress_search", host: "aliexpress.ru", kind: "aliexpress" },
  ];
  const enabled = (process.env.MARKETPLACE_SOURCES ?? sources.map((source) => source.kind).join(","))
    .split(",")
    .map((value) => value.trim().toLocaleLowerCase("ru"))
    .filter(Boolean);
  const aliases: Record<string, MarketplaceSource["kind"]> = {
    wildberries: "wb",
    wb: "wb",
    yandex_market: "yandex",
    yandex: "yandex",
    ozon: "ozon",
    dns: "dns",
    megamarket: "megamarket",
    citilink: "citilink",
    avito: "avito",
    aliexpress: "aliexpress",
    ali: "aliexpress",
  };
  const allowed = new Set(enabled.map((value) => aliases[value] ?? (value as MarketplaceSource["kind"])));
  // One Streamable HTTP session for all marketplace tools — after marketplace-mcp
  // restart a single reconnect recovers every source instead of N stale sessions.
  const client = new MarketplaceMcpClient(endpoint, token, tenant);
  return sources
    .filter((source) => allowed.has(source.kind))
    .map((source) => new McpMarketplaceAdapter(client, source));
}

export function marketplaceSearchQueries(product: Product, kind: MarketplaceKind): string[] {
  const name = collapseWs(product.name);
  // «—» is the unknown-brand placeholder, not a word to search for («— чернила эпсон C13T673», 2026-10-28).
  const brand = product.brand.trim() === "—" ? "" : product.brand;
  const brandModel = collapseWs([brand, product.model].filter(Boolean).join(" "));
  const mpnBrandModel = collapseWs([product.mpn, brand, product.model].filter(Boolean).join(" "));
  const mpn = collapseWs(product.mpn);
  const repeatedArticle = mpn.toLowerCase() === collapseWs(product.model).toLowerCase();
  const preferTitle = kind === "citilink" || kind === "wb" || kind === "avito";
  // WB/Avito: never lead with Pale Grey MPN. Title, then brand+model.
  const ordered = preferTitle
    ? kind === "citilink"
      ? [name, brandModel, ...(repeatedArticle ? [] : [mpnBrandModel]), mpn]
      : [name, brandModel]
    : kind === "aliexpress" && repeatedArticle
      ? [name, brandModel]
      : [mpnBrandModel, name, brandModel];
  const seen = new Set<string>();
  const queries: string[] = [];
  for (const query of ordered) {
    const key = query.toLocaleLowerCase("ru");
    if (!query || seen.has(key)) continue;
    seen.add(key);
    queries.push(query);
  }
  return queries;
}

function collapseWs(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function isRetryableEmptySearch(raw: string): boolean {
  if (isAntibotTransportError(raw)) return false;
  return /zero product tiles|matched nothing|parser.?drift|dom shape moved/i.test(raw);
}

function citilinkIdentityUrls(items: JsonObject[], product: Product): string[] {
  const { strong } = productIdentityTokens(product);
  const urls: string[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const title = firstString(item.title, item.name) ?? "";
    const url = firstString(item.url, item.link, item.product_url);
    if (!url?.includes("/product/") || seen.has(url)) continue;
    const hay = `${title} ${url}`.toLocaleLowerCase("ru");
    if (tokensIn(hay, strong).length === 0) continue;
    seen.add(url);
    urls.push(url);
  }
  return urls;
}

export function preferRelevantOffers(left: Offer, right: Offer): number {
  const rank = (match: MatchKind) =>
    match === "exact" ? 0 : match === "probable" ? 1 : match === "analog" ? 2 : 3;
  return rank(left.match) - rank(right.match);
}

function mergeUniqueOffers(left: Offer[], right: Offer[]): Offer[] {
  const seen = new Set<string>();
  return [...left, ...right].filter((offer) => {
    // Search/category fallbacks are shared by unrelated cards and are not identities.
    const cardUrl = /\/(?:search|catalog|category)(?:[/?]|$)/i.test(offer.url) ? offer.id : offer.url || offer.id;
    const key = JSON.stringify([offer.source, cardUrl, offer.seller, offer.price, offer.priceCondition, offer.mpn, offer.title.trim().replace(/\s+/g, " ").toLocaleLowerCase("ru")]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort(preferRelevantOffers);
}

function marketplaceSearchUrl(source: MarketplaceSource, product: Product): string {
  const text = product.mpn || `${product.brand} ${product.model}`.trim() || product.model;
  if (source.kind === "ozon") return `https://www.ozon.ru/search/?text=${encodeURIComponent(text)}`;
  if (source.kind === "yandex") {
    return `https://market.yandex.ru/search?text=${encodeURIComponent(product.mpn || `${product.brand} ${product.model}`)}`;
  }
  if (source.kind === "dns") {
    return `https://www.dns-shop.ru/search/?q=${encodeURIComponent(text)}`;
  }
  if (source.kind === "citilink") {
    const q = product.name.trim() || text;
    return `https://www.citilink.ru/search/?text=${encodeURIComponent(q)}`;
  }
  if (source.kind === "avito") {
    const q = product.name.trim() || `${product.brand} ${product.model}`.trim() || product.model;
    const category = avitoCategoryId(product);
    return category
      ? `https://www.avito.ru/all/tovary_dlya_kompyutera?cd=1&q=${encodeURIComponent(q)}`
      : `https://www.avito.ru/all?q=${encodeURIComponent(q)}`;
  }
  if (source.kind === "aliexpress") {
    return `https://aliexpress.ru/wholesale?SearchText=${encodeURIComponent(text)}`;
  }
  return `https://${source.host}/search?q=${encodeURIComponent(text)}`;
}

function offerUrl(source: MarketplaceSource, item: JsonObject, sourceId: string, product: Product): string {
  const explicit = firstString(item.url, item.link, item.product_url);
  if (explicit?.startsWith("http")) return explicit;
  if (source.kind === "wb") return `https://www.wildberries.ru/catalog/${sourceId}/detail.aspx`;
  return marketplaceSearchUrl(source, product);
}

function matchKind(title: string, offerMpn: string | undefined, product: Product): MatchKind {
  const haystack = title.toLocaleLowerCase("ru");
  const mpn = product.mpn.trim().toLocaleLowerCase("ru");
  const model = product.model.trim().toLocaleLowerCase("ru");
  if (mpn && (offerMpn?.toLocaleLowerCase("ru") === mpn || haystack.includes(mpn))) return "exact";
  if (model && haystack.includes(model)) return "probable";
  return "doubtful";
}

function extractText(content: unknown): string | undefined {
  if (!Array.isArray(content)) return undefined;
  const part = content.find(
    (entry): entry is { type: "text"; text: string } =>
      isObject(entry) && entry.type === "text" && typeof entry.text === "string",
  );
  return part?.text;
}

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return undefined;
}

/**
 * Connectors name the listing photo differently: a plain URL string, `{ url }`,
 * or Avito's size map `{ "208x156": url, "636x476": url }`. Only absolute https
 * URLs pass — the manager's browser loads them directly.
 */
export function marketplaceImageUrl(item: JsonObject): string | undefined {
  const candidates = [item.image_url, item.image, item.thumbnail, item.picture, item.photo];
  if (Array.isArray(item.images)) candidates.push(item.images[0]);
  for (const candidate of candidates) {
    const url = imageCandidateUrl(candidate);
    if (url) return url;
  }
  return undefined;
}

function imageCandidateUrl(value: unknown): string | undefined {
  if (typeof value === "string") return httpsUrl(value);
  if (!isObject(value)) return undefined;
  const direct = httpsUrl(firstString(value.url, value.src) ?? "");
  if (direct) return direct;
  // Size map: take the widest variant.
  let best: { width: number; url: string } | undefined;
  for (const [key, raw] of Object.entries(value)) {
    const width = Number(/^(\d+)x\d+$/.exec(key)?.[1]);
    const url = typeof raw === "string" ? httpsUrl(raw) : undefined;
    if (url && Number.isFinite(width) && (!best || width > best.width)) best = { width, url };
  }
  return best?.url;
}

function httpsUrl(raw: string): string | undefined {
  const value = raw.trim().startsWith("//") ? `https:${raw.trim()}` : raw.trim();
  try {
    return new URL(value).protocol === "https:" ? value : undefined;
  } catch {
    return undefined;
  }
}

function firstBoolean(...values: unknown[]): boolean | undefined {
  return values.find((value): value is boolean => typeof value === "boolean");
}

/** HTML doctype / 439 page must not become a silent empty «Готово». */
export function marketplacePayloadBlockReason(payload: JsonObject): string | undefined {
  const blob = JSON.stringify(payload);
  const status = payload.status ?? payload.status_code ?? payload.http_status;
  if (status === 439 || isAvitoPowError(blob)) return "HTTP 439 firewallPow";
  if (status === 405 || isMegamarketWafError(blob)) return "HTTP 405 nginx";
  if (/<!doctype|<\s*html[\s>]|text\/html/i.test(blob)) {
    return "HTML doctype instead of catalog JSON";
  }
  return undefined;
}

export function marketplacePayloadItems(payload: JsonObject): JsonObject[] {
  const nested = isObject(payload.result) ? payload.result : undefined;
  const data = isObject(payload.data) ? payload.data : undefined;
  const candidates = [
    payload.items,
    nested?.items,
    data?.items,
    payload.products,
    data?.products,
    nested?.products,
  ];
  for (const value of candidates) {
    if (Array.isArray(value)) return value.filter(isObject);
  }
  return [];
}

/** MCP 2.4.2 flags the search-goods path in meta.warnings; logs also set fallback. */
export function isWbSearchGoodsFallback(payload: JsonObject): boolean {
  if (payload.fallback === true) return true;
  const meta = isObject(payload.meta) ? payload.meta : undefined;
  const warnings = meta?.warnings;
  const warningText = [
    typeof payload.warning === "string" ? payload.warning : "",
    Array.isArray(warnings)
      ? warnings.filter((value): value is string => typeof value === "string").join(" ")
      : "",
  ].join(" ");
  if (/fallback|legacy id path|search-goods/i.test(warningText)) return true;
  const total = payload.total_ids ?? payload.total;
  return payload.page_size === 30 && (total === 2000 || total === "2000");
}

/**
 * v9 403 + search-goods: either junk cards, or no_results after card/v4 403
 * (`total_ids` still 2000). That is not a live empty SERP.
 */
export function isWbStaleCatalogPayload(
  payload: JsonObject,
  items: JsonObject[],
  product: Product,
): boolean {
  if (isWbSearchGoodsFallback(payload) && items.length === 0) return true;
  if (isWbSearchGoodsFallback(payload) && wbItemsClashSelectedCategory(items, product)) return true;
  const total = payload.total_ids ?? payload.total;
  return payload.status === "no_results" && typeof total === "number" && total >= 100;
}

/** Official SERP for a keyboard/mouse query never comes back as only diapers/SSD. */
export function wbItemsClashSelectedCategory(items: JsonObject[], product: Product): boolean {
  if (categorySelfTokens(product).length === 0) return false;
  const titled = items.filter((item) => firstString(item.title, item.name));
  if (titled.length < 3) return false;
  return !titled.some((item) => {
    const title = firstString(item.title, item.name) ?? "";
    const entity = firstString(item.entity, item.subject, item.subj_name, item.subject_name) ?? "";
    return hasSelfCategory(product, `${title} ${entity}`.toLocaleLowerCase("ru"));
  });
}

function kopeckPrice(...values: unknown[]): number | undefined {
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) continue;
    return value >= 1000 ? Math.round(value / 100) : Math.round(value);
  }
  return undefined;
}

function sizesPrice(item: JsonObject): number | undefined {
  const sizes = item.sizes;
  if (!Array.isArray(sizes)) return undefined;
  for (const size of sizes) {
    if (!isObject(size) || !isObject(size.price)) continue;
    const price = kopeckPrice(size.price.product, size.price.total, size.price.basic);
    if (price !== undefined) return price;
  }
  return undefined;
}

export function marketplaceItemPrice(item: JsonObject): number | undefined {
  return (
    firstPrice(item.price_rub, item.price, item.card_price) ??
    sizesPrice(item) ??
    kopeckPrice(item.salePriceU, item.priceU)
  );
}

export function marketplacePriceCondition(item: JsonObject, kind: MarketplaceKind): string {
  // Ozon search shows the Ozon-card (bank card) price; a company pays the regular one,
  // live 2026-10-12 3–5% higher. Top rows get the regular price from the card check.
  if (kind === "ozon") return "Цена с Ozon Картой; обычная цена выше, уточняется на карточке";
  if (firstPrice(item.price_with_plus, item.card_price) !== undefined) {
    return "Есть цена по подписке/карте";
  }
  return "Публичная цена";
}

function firstPrice(...values: unknown[]): number | undefined {
  for (const value of values) {
    if (typeof value === "number" && Number.isFinite(value) && value > 0) return value;
    if (typeof value === "string") {
      // Shops group thousands with any Unicode space: NBSP, and Ozon's thin
      // space U+2009 \u2014 missing it turned "2 939 \u20bd" into 2 \u20bd.
      const match = value.replace(/\s/gu, " ").match(/\d[\d ]*(?:[.,]\d+)?/);
      if (!match) continue;
      const parsed = Number(match[0].replaceAll(" ", "").replace(",", "."));
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  return undefined;
}
