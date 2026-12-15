---
type: community
cohesion: 0.11
members: 31
---

# test_card_verification_records.py

**Cohesion:** 0.11 - loosely connected
**Members:** 31 nodes

## Members
- [[The 2026-09-13 hollow frame, end to end through the real yandex server.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[Verification reads the actual native card shape, rather than synthetic flat…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[WbCardItem]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[WbCardResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/models_output.py
- [[card()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_2]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_3]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_4]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_5]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_6]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[card()_7]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[fake_fetch()_6]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[fixture_card()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_identity_verification.py
- [[parametrize_4]] - code
- [[test_ambiguous_or_wrong_record_never_verifies_price()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_card_verification_records.py]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_dedupe_keeps_distinct_known_variants_of_same_product()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_detmir_canonical_url_dispatches_requested_id()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_detmir_fixture_product_is_unwrapped_for_price_and_identity()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_invalid_observed_price_stays_unknown()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_mcp_rejects_nonfinite_expected_price_before_querying_source()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_missing_requested_wb_row_does_not_use_another_price()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_numeric_card_identifier_does_not_pick_unrelated_digits()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_wb_fixture_color_survives_card_model_and_mcp_verification()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_identity_verification.py
- [[test_wb_price_and_identity_use_the_same_requested_fixture_row()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_wildberries_adapter_reads_typed_attributes()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_server.py
- [[test_yandex_empty_shell_never_becomes_a_verified_card()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_yandex_matching_variant_can_verify_price()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[test_yandex_variant_mismatch_is_rejected_before_price_delta()]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_card_verification_records.py
- [[wb_search()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/compare-connector/tests/test_server.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/test_card_verification_recordspy
SORT file.name ASC
```

## Connections to other communities
- 6 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 5 edges to [[_COMMUNITY_wb_connectormodels_output.py]]
- 5 edges to [[_COMMUNITY_types]]
- 3 edges to [[_COMMUNITY_detmir_connectorserver.py]]
- 3 edges to [[_COMMUNITY_ProductIdentity]]
- 3 edges to [[_COMMUNITY_ozon_connectormodels_output.py]]
- 3 edges to [[_COMMUNITY_json]]
- 2 edges to [[_COMMUNITY_test_source_warnings.py]]
- 2 edges to [[_COMMUNITY_wb-connectorteststest_parser_live.py]]
- 2 edges to [[_COMMUNITY_pydantic]]
- 1 edge to [[_COMMUNITY_MarketOffer]]
- 1 edge to [[_COMMUNITY__FakeResponse_1]]
- 1 edge to [[_COMMUNITY_compare-connectorteststest_server.py]]
- 1 edge to [[_COMMUNITY_pytest]]
- 1 edge to [[_COMMUNITY_detmir-connectorteststest_parser_live.py]]
- 1 edge to [[_COMMUNITY_test_search_offer_integrity.py]]
- 1 edge to [[_COMMUNITY_pathlib]]

## Top bridge nodes
- [[test_card_verification_records.py]] - degree 30, connects to 11 communities
- [[WbCardItem]] - degree 18, connects to 4 communities
- [[WbCardResponse]] - degree 10, connects to 2 communities
- [[test_detmir_fixture_product_is_unwrapped_for_price_and_identity()]] - degree 5, connects to 2 communities
- [[card()_5]] - degree 12, connects to 1 community