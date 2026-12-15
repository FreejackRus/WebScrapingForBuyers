---
type: community
cohesion: 0.60
members: 5
---

# packages_service_kit_dist_index

**Cohesion:** 0.60 - moderately connected
**Members:** 5 nodes

## Members
- [[analysissrcserver.ts]] - code - apps/analysis/src/server.ts
- [[gatewaysrcserver.ts]] - code - apps/gateway/src/server.ts
- [[packages_service_kit_dist_index]] - concept
- [[packages_service_kit_dist_index_listenservice]] - concept
- [[searchsrcserver.ts]] - code - apps/search/src/server.ts

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/packages_service_kit_dist_index
SORT file.name ASC
```

## Connections to other communities
- 3 edges to [[_COMMUNITY_searchsrcapp.ts]]
- 3 edges to [[_COMMUNITY_gatewaysrcapp.ts]]
- 3 edges to [[_COMMUNITY_analysissrcapp.ts]]
- 3 edges to [[_COMMUNITY_identitysrcapp.ts]]
- 1 edge to [[_COMMUNITY_watchlist-checker.ts]]

## Top bridge nodes
- [[packages_service_kit_dist_index]] - degree 9, connects to 5 communities
- [[analysissrcserver.ts]] - degree 4, connects to 1 community
- [[gatewaysrcserver.ts]] - degree 4, connects to 1 community
- [[searchsrcserver.ts]] - degree 4, connects to 1 community
- [[packages_service_kit_dist_index_listenservice]] - degree 4, connects to 1 community