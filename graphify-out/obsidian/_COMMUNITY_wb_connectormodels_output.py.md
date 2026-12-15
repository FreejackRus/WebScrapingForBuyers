---
type: community
cohesion: 0.15
members: 19
---

# wb_connector/models_output.py

**Cohesion:** 0.15 - loosely connected
**Members:** 19 nodes

## Members
- [[A page of products from one catalog category. ``items`` uses the same shape as…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[A slice of the WB catalog tree. The full menu is ~800 KB, which is far too…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[BaseModel]] - code
- [[Legal identity behind a WB supplier id. WB publishes the registered entity for…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[One buyer question, with the seller's answer when there is one.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[One node of the WB catalog tree. ``shard`` and ``query`` together form the…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[Pydantic output models for the WB connector (Stage 2). Every tool returns a…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WB sub-check entry adds the baseline-comparison fields WB reports.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbCategoriesResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbCategoryNode]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbCategoryProductsResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbQuestionItem]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbQuestionsResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbReviewItem]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbReviewsResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbRootInfoResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbSelfCheckEntry]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbSellerResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[wb_connectormodels_output.py]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/wb_connector/models_outputpy
SORT file.name ASC
```

## Connections to other communities
- 24 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 5 edges to [[_COMMUNITY_test_card_verification_records.py]]
- 3 edges to [[_COMMUNITY_pydantic]]
- 3 edges to [[_COMMUNITY_test_source_warnings.py]]
- 1 edge to [[_COMMUNITY_types]]
- 1 edge to [[_COMMUNITY_test_search_offer_integrity.py]]
- 1 edge to [[_COMMUNITY_json]]
- 1 edge to [[_COMMUNITY_wb-connectorteststest_parser_live.py]]

## Top bridge nodes
- [[wb_connectormodels_output.py]] - degree 26, connects to 8 communities
- [[BaseModel]] - degree 13, connects to 3 communities
- [[WbCategoryNode]] - degree 6, connects to 1 community
- [[WbCategoriesResponse]] - degree 5, connects to 1 community
- [[WbCategoryProductsResponse]] - degree 5, connects to 1 community