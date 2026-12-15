---
type: community
cohesion: 0.31
members: 9
---

# avito_connector/settings.py

**Cohesion:** 0.31 - loosely connected
**Members:** 9 nodes

## Members
- [[Avito connector runtime settings (env-driven via AVITO_ prefix). Env vars (all…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/settings.py
- [[AvitoSettings]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/settings.py
- [[BaseSettings_1]] - code
- [[Secret hygiene for the proxy setting. The proxy URL may carry userpass…_1]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/tests/test_settings_secrets.py
- [[avito-connectorteststest_settings_secrets.py]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/tests/test_settings_secrets.py
- [[avito_connectorsettings.py]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/settings.py
- [[get_settings()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/settings.py
- [[test_the_proxy_secret_is_still_available_to_the_fetch()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/tests/test_settings_secrets.py
- [[test_the_proxy_secret_never_appears_in_settings_dumps()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/tests/test_settings_secrets.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/avito_connector/settingspy
SORT file.name ASC
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_avito_connectorserver.py]]
- 2 edges to [[_COMMUNITY_functools]]
- 2 edges to [[_COMMUNITY_pydantic]]
- 1 edge to [[_COMMUNITY_json]]

## Top bridge nodes
- [[avito_connectorsettings.py]] - degree 8, connects to 3 communities
- [[avito-connectorteststest_settings_secrets.py]] - degree 6, connects to 2 communities
- [[get_settings()_1]] - degree 3, connects to 1 community