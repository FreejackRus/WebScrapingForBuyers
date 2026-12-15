---
type: community
cohesion: 0.36
members: 8
---

# aliexpress_connector/models_output.py

**Cohesion:** 0.36 - loosely connected
**Members:** 8 nodes

## Members
- [[AliCardResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[AliSearchItemOut]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[AliSearchResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[BaseModel_10]] - code
- [[Pydantic output models for the AliExpress MCP connector.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[aliexpress_connectormodels_output.py]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[search()_10]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_coupon_warning_keeps_regular_price_and_does_not_claim_failure()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/aliexpress_connector/models_outputpy
SORT file.name ASC
```

## Connections to other communities
- 6 edges to [[_COMMUNITY_aliexpress_connectorserver.py]]
- 3 edges to [[_COMMUNITY_aliexpress_card]]
- 3 edges to [[_COMMUNITY_pydantic]]
- 2 edges to [[_COMMUNITY_test_source_warnings.py]]

## Top bridge nodes
- [[aliexpress_connectormodels_output.py]] - degree 10, connects to 3 communities
- [[AliSearchResponse]] - degree 5, connects to 2 communities
- [[AliCardResponse]] - degree 4, connects to 2 communities
- [[AliSearchItemOut]] - degree 5, connects to 1 community
- [[test_coupon_warning_keeps_regular_price_and_does_not_claim_failure()]] - degree 5, connects to 1 community