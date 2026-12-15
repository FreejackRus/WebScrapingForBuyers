---
type: community
cohesion: 0.07
members: 51
---

# search/src/app.ts

**Cohesion:** 0.07 - loosely connected
**Members:** 51 nodes

## Members
- [[dot-append()]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-constructor()_22]] - code - apps/search/src/application/source-monitor.ts
- [[dot-constructor()_23]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-drain()_1]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-flush()_1]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-get()_4]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-load()_3]] - code - apps/search/src/application/source-monitor.ts
- [[dot-load()_4]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-report()_1]] - code - apps/search/src/application/source-monitor.ts
- [[dot-round()]] - code - apps/search/src/application/source-monitor.ts
- [[dot-runOnce()]] - code - apps/search/src/application/source-monitor.ts
- [[dot-runScheduledRound()]] - code - apps/search/src/application/source-monitor.ts
- [[dot-save()_1]] - code - apps/search/src/application/source-monitor.ts
- [[dot-schedule()_2]] - code - apps/search/src/application/source-monitor.ts
- [[dot-schedule()_3]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[dot-stop()_1]] - code - apps/search/src/application/source-monitor.ts
- [[dot-write()_1]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[2026-10-29 — поиск по живым данным и недельному отчёту]] - document - docs/PROJECT_CONTEXT.md
- [[CANARIES]] - code - apps/search/src/application/source-monitor.ts
- [[DEFAULT_CANARY]] - code - apps/search/src/application/source-monitor.ts
- [[FAILURE_ALERT_THRESHOLD]] - code - apps/search/src/application/source-monitor.ts
- [[HISTORY_PER_SOURCE]] - code - apps/search/src/application/source-monitor.ts
- [[PriceHistoryStore]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[SourceMonitor]] - code - apps/search/src/application/source-monitor.ts
- [[SourceMonitorOptions]] - code - apps/search/src/application/source-monitor.ts
- [[allowDemoSources()]] - code - apps/search/src/app.ts
- [[buildSearchApp()]] - code - apps/search/src/app.ts
- [[canaryFor()]] - code - apps/search/src/application/source-monitor.ts
- [[check()_2]] - code - apps/search/src/application/source-monitor.test.ts
- [[checkErrorOutcome()]] - code - apps/search/src/application/source-monitor.ts
- [[createCardVerifiersFromEnv()]] - code - apps/search/src/infrastructure/sources/card-verifiers.ts
- [[createCitilinkAgentSources()]] - code - apps/search/src/infrastructure/sources/citilink-agent-adapter.ts
- [[createDemoSources()]] - code - apps/search/src/infrastructure/sources/demo-source-adapter.ts
- [[createHttpMarketplaceSources()]] - code - apps/search/src/infrastructure/sources/http-marketplace-adapter.ts
- [[createMarketplaceSourcesFromEnv()]] - code - apps/search/src/infrastructure/sources/mcp-marketplace-adapter.ts
- [[envNumber()]] - code - apps/search/src/app.ts
- [[isPoint()]] - code - apps/search/src/infrastructure/history/price-history-store.ts
- [[packages_contracts_dist_index_sourcecheck]] - concept
- [[packages_contracts_dist_index_sourcecheckoutcome]] - concept
- [[packages_contracts_dist_index_sourcehealthreport]] - concept
- [[probe()_4]] - code - apps/search/src/application/source-monitor.ts
- [[productForTypedQuery()]] - code - apps/search/src/domain/wildcard-article.ts
- [[registerReliability()]] - code - apps/search/src/app.ts
- [[reliability-routes.ts]] - code - apps/search/src/http/reliability-routes.ts
- [[reliabilityRoutes()]] - code - apps/search/src/http/reliability-routes.ts
- [[searchsrcapp.ts]] - code - apps/search/src/app.ts
- [[source-monitor.test.ts]] - code - apps/search/src/application/source-monitor.test.ts
- [[source-monitor.ts]] - code - apps/search/src/application/source-monitor.ts
- [[sourceAlerts()]] - code - apps/search/src/application/source-monitor.ts
- [[summarizeSource()]] - code - apps/search/src/application/source-monitor.ts
- [[Подключение реального источника]] - document - README.md

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/search/src/appts
SORT file.name ASC
```

## Connections to other communities
- 23 edges to [[_COMMUNITY_packages_contracts_dist_index]]
- 10 edges to [[_COMMUNITY_search-service.ts]]
- 9 edges to [[_COMMUNITY_mcp-marketplace-adapter.ts]]
- 9 edges to [[_COMMUNITY_product-from-query.ts]]
- 9 edges to [[_COMMUNITY_citilink-agent.mjs]]
- 5 edges to [[_COMMUNITY_QualityEvaluator]]
- 5 edges to [[_COMMUNITY_card-verifiers.ts]]
- 4 edges to [[_COMMUNITY_marketplace-relevance.ts]]
- 3 edges to [[_COMMUNITY_b2b-distributor-adapter.ts]]
- 3 edges to [[_COMMUNITY_packages_service_kit_dist_index]]
- 3 edges to [[_COMMUNITY_system-healthuiindex.tsx]]
- 2 edges to [[_COMMUNITY_storefront-distributor-adapter.ts]]
- 2 edges to [[_COMMUNITY_quality-eval.ts]]
- 1 edge to [[_COMMUNITY_CLAUDE]]
- 1 edge to [[_COMMUNITY_Как получить доступ]]
- 1 edge to [[_COMMUNITY_contractssrcindex.ts]]
- 1 edge to [[_COMMUNITY_useUserStore]]
- 1 edge to [[_COMMUNITY_identitysrcapp.ts]]
- 1 edge to [[_COMMUNITY_service-kitsrcindex.ts]]
- 1 edge to [[_COMMUNITY_Итерации]]
- 1 edge to [[_COMMUNITY_ПЕРЕМЕНА Price Radar — MVP]]

## Top bridge nodes
- [[searchsrcapp.ts]] - degree 39, connects to 13 communities
- [[source-monitor.ts]] - degree 26, connects to 5 communities
- [[buildSearchApp()]] - degree 17, connects to 5 communities
- [[PriceHistoryStore]] - degree 16, connects to 4 communities
- [[source-monitor.test.ts]] - degree 18, connects to 3 communities