---
type: community
cohesion: 0.50
members: 5
---

# megamarket_connector/settings.py

**Cohesion:** 0.50 - moderately connected
**Members:** 5 nodes

## Members
- [[BaseSettings_11]] - code
- [[Megamarket connector runtime settings (env-driven via MEGAMARKET_ prefix).]] - rationale - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/src/megamarket_connector/settings.py
- [[MegamarketSettings]] - code - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/src/megamarket_connector/settings.py
- [[get_settings()_11]] - code - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/src/megamarket_connector/settings.py
- [[megamarket_connectorsettings.py]] - code - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/src/megamarket_connector/settings.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/megamarket_connector/settingspy
SORT file.name ASC
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_log_event]]
- 2 edges to [[_COMMUNITY_functools]]
- 1 edge to [[_COMMUNITY_pydantic]]

## Top bridge nodes
- [[megamarket_connectorsettings.py]] - degree 7, connects to 3 communities
- [[get_settings()_11]] - degree 3, connects to 1 community