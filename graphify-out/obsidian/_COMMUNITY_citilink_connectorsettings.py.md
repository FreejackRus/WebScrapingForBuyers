---
type: community
cohesion: 0.50
members: 5
---

# citilink_connector/settings.py

**Cohesion:** 0.50 - moderately connected
**Members:** 5 nodes

## Members
- [[BaseSettings_10]] - code
- [[Citilink connector runtime settings (env-driven via CITILINK_ prefix).]] - rationale - mcp-servers/ru-marketplace-mcp/packages/citilink-connector/src/citilink_connector/settings.py
- [[CitilinkSettings]] - code - mcp-servers/ru-marketplace-mcp/packages/citilink-connector/src/citilink_connector/settings.py
- [[citilink_connectorsettings.py]] - code - mcp-servers/ru-marketplace-mcp/packages/citilink-connector/src/citilink_connector/settings.py
- [[get_settings()_10]] - code - mcp-servers/ru-marketplace-mcp/packages/citilink-connector/src/citilink_connector/settings.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/citilink_connector/settingspy
SORT file.name ASC
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_citilink_connectorserver.py]]
- 2 edges to [[_COMMUNITY_functools]]
- 1 edge to [[_COMMUNITY_pydantic]]

## Top bridge nodes
- [[citilink_connectorsettings.py]] - degree 7, connects to 3 communities
- [[get_settings()_10]] - degree 3, connects to 1 community