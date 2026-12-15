---
type: community
cohesion: 0.24
members: 11
---

# test_source_warnings.py

**Cohesion:** 0.24 - loosely connected
**Members:** 11 nodes

## Members
- [[WbSearchResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[parametrize_20]] - code
- [[search()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[search()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[search()_2]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_every_native_adapter_preserves_warnings()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_no_results_without_meta_is_not_invented_degradation()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_source_warnings.py]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_unhealthy_without_reason_gets_explicit_diagnostic()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_warning_does_not_drop_valid_offer_and_is_isolated_per_request()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py
- [[test_warnings_are_bounded_normalized_deduplicated_and_redacted()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_source_warnings.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/test_source_warningspy
SORT file.name ASC
```

## Connections to other communities
- 6 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 3 edges to [[_COMMUNITY_wb_connectormodels_output.py]]
- 2 edges to [[_COMMUNITY_test_card_verification_records.py]]
- 2 edges to [[_COMMUNITY_aliexpress_connectormodels_output.py]]
- 2 edges to [[_COMMUNITY_types]]
- 1 edge to [[_COMMUNITY_test_search_offer_integrity.py]]
- 1 edge to [[_COMMUNITY_json]]
- 1 edge to [[_COMMUNITY_test_source_selection.py]]
- 1 edge to [[_COMMUNITY_pytest]]

## Top bridge nodes
- [[test_source_warnings.py]] - degree 12, connects to 6 communities
- [[WbSearchResponse]] - degree 7, connects to 3 communities
- [[test_warning_does_not_drop_valid_offer_and_is_isolated_per_request()]] - degree 6, connects to 2 communities
- [[search()_2]] - degree 4, connects to 2 communities
- [[search()]] - degree 4, connects to 1 community