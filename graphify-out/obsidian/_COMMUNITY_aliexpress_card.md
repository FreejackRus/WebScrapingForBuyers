---
type: community
cohesion: 0.26
members: 12
---

# aliexpress_card

**Cohesion:** 0.26 - loosely connected
**Members:** 12 nodes

## Members
- [[AliExpress carries the shared envelope unchanged.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[Fetch one AliExpress product card, rendered in the operator's Chrome. Review…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Field_5]] - code
- [[MetaOut_5]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[Search AliExpress, rendered in the operator's Chrome.  Return Format…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[aliexpress_card()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[aliexpress_search()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[description_7]] - code
- [[max_length_5]] - code
- [[min_length_5]] - code
- [[tool_5]] - code
- [[Добавлено_8]] - document - mcp-servers/ru-marketplace-mcp/CHANGELOG.md

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/aliexpress_card
SORT file.name ASC
```

## Connections to other communities
- 13 edges to [[_COMMUNITY_aliexpress_connectorserver.py]]
- 4 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 3 edges to [[_COMMUNITY_aliexpress_connectormodels_output.py]]
- 3 edges to [[_COMMUNITY_TransportDownError]]
- 2 edges to [[_COMMUNITY_chrome_cdp.py]]
- 2 edges to [[_COMMUNITY_log_event]]
- 1 edge to [[_COMMUNITY_pydantic]]
- 1 edge to [[_COMMUNITY_Как получить доступ]]
- 1 edge to [[_COMMUNITY_compare_prices]]
- 1 edge to [[_COMMUNITY_Changelog]]

## Top bridge nodes
- [[aliexpress_search()]] - degree 21, connects to 7 communities
- [[aliexpress_card()]] - degree 21, connects to 6 communities
- [[MetaOut_5]] - degree 6, connects to 3 communities
- [[Добавлено_8]] - degree 4, connects to 2 communities