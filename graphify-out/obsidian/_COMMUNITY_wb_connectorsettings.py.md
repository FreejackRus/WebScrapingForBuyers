---
type: community
cohesion: 0.24
members: 11
---

# wb_connector/settings.py

**Cohesion:** 0.24 - loosely connected
**Members:** 11 nodes

## Members
- [[dot-_normalise_search_transport()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/settings.py
- [[BaseSettings]] - code
- [[Secret hygiene for the proxy setting. The proxy URL may carry userpass…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_settings_secrets.py
- [[WB connector settings (pydantic-settings BaseSettings, env_prefix='WB_'). All…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/settings.py
- [[WBSettings]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/settings.py
- [[field_validator]] - code
- [[get_settings()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/settings.py
- [[test_the_proxy_secret_is_still_available_to_the_fetch()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_settings_secrets.py
- [[test_the_proxy_secret_never_appears_in_settings_dumps()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_settings_secrets.py
- [[wb-connectorteststest_settings_secrets.py]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_settings_secrets.py
- [[wb_connectorsettings.py]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/settings.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/wb_connector/settingspy
SORT file.name ASC
```

## Connections to other communities
- 5 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 2 edges to [[_COMMUNITY_test_storefront_search.py]]
- 2 edges to [[_COMMUNITY_functools]]
- 2 edges to [[_COMMUNITY_json]]
- 2 edges to [[_COMMUNITY_pydantic]]
- 1 edge to [[_COMMUNITY_pytest]]

## Top bridge nodes
- [[wb_connectorsettings.py]] - degree 10, connects to 5 communities
- [[get_settings()]] - degree 8, connects to 3 communities
- [[wb-connectorteststest_settings_secrets.py]] - degree 6, connects to 2 communities