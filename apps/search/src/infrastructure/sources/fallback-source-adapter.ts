import type { Offer, Product } from "@peremena/contracts";

import { isConfirmedEmpty, rawFoundOf, type SourceAdapter } from "../../domain/source-adapter.js";
import { BlockedSourceCooldownAdapter } from "./blocked-source-cooldown-adapter.js";
import {
  isAntibotTransportError,
  isMcpUnavailableError,
  isWbStaleCatalogMiss,
} from "./mcp-marketplace-adapter.js";

/** One short admin line; avoid chaining MCP jargon + rate-limit walls. */
export function presentChainedSourceErrors(name: string, errors: string[]): string {
  if (errors.length === 0) return "неизвестная ошибка";
  if (errors.length === 1) return errors[0]!;
  if (name === "Wildberries") {
    const last = errors[errors.length - 1]!;
    if (/лимит запросов|rate-limited/i.test(last)) return last;
    if (errors.some(isWbStaleCatalogMiss) && /каталог недоступен/i.test(last)) return last;
    return last;
  }
  return errors.join(" → fallback: ");
}

export class FallbackSourceAdapter implements SourceAdapter {
  constructor(
    readonly name: string,
    private readonly adapters: SourceAdapter[],
  ) {}

  async search(product: Product, signal?: AbortSignal, query?: string): Promise<Offer[]> {
    const errors: string[] = [];
    let bestEmpty: Offer[] = [];
    for (const [index, adapter] of this.adapters.entries()) {
      signal?.throwIfAborted();
      try {
        const offers = await adapter.search(product, signal, query);
        if (offers.length > 0 || isConfirmedEmpty(offers)) return offers;
        const found = rawFoundOf(offers);
        if (this.name === "Ситилинк" && index === this.adapters.length - 1 && found > 0) return offers;
        if (found > rawFoundOf(bestEmpty)) bestEmpty = offers;
        // Live empty MCP is not a second catalog hit. After a stale
        // search-goods miss we already threw, so this path is live-empty.
        if (this.name === "Wildberries" && errors.length === 0) return [];
      } catch (error) {
        const message = error instanceof Error ? error.message : "неизвестная ошибка";
        errors.push(message);
        if (isAntibotTransportError(message)) {
          break;
        }
        // Live MCP empty/filter is not "MCP down". Stale search-goods
        // (fallback + чужая категория) is a catalog miss — one HTTP try.
        if (
          this.name === "Wildberries" &&
          !isMcpUnavailableError(message) &&
          !isWbStaleCatalogMiss(message)
        ) {
          break;
        }
      }
    }
    if (errors.length > 0) throw new Error(presentChainedSourceErrors(this.name, errors));
    return bestEmpty;
  }
}

export function mergeSourceFallbacks(groups: SourceAdapter[][]): SourceAdapter[] {
  const byName = new Map<string, SourceAdapter[]>();
  for (const source of groups.flat()) {
    const adapters = byName.get(source.name) ?? [];
    adapters.push(source);
    byName.set(source.name, adapters);
  }
  return [...byName].map(([name, adapters]) => {
    const source = adapters.length === 1 ? adapters[0]! : new FallbackSourceAdapter(name, adapters);
    if (name === "Ozon") {
      return new BlockedSourceCooldownAdapter(source, (message) => /\b(?:403|429|cdp_blocked)\b/iu.test(message));
    }
    return name === "Ситилинк"
      ? new BlockedSourceCooldownAdapter(source, (message) => /\b429\b|rate[- ]limit|лимит запросов/iu.test(message))
      : source;
  });
}
