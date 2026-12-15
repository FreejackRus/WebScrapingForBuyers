---
type: community
cohesion: 0.07
members: 37
---

# pathlib

**Cohesion:** 0.07 - loosely connected
**Members:** 37 nodes

## Members
- [[Ask pytest how many tests the documented selection collects.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_test_count.py
- [[Collection failures must not be converted into a successful documentation gate.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/test_test_count_gate.py
- [[Fail if measured offline coverage drops below the documented floor. The offline…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[Fail if the documented offline-test count disagrees with the real one. The…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_test_count.py
- [[Golden shape checks for normalized Detsky Mir fixture payloads.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/detmir-connector/tests/test_shape_reference.py
- [[Golden shape checks for normalized Wildberries fixture payloads.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_shape_reference.py
- [[Golden shape for the captured Megamarket search normalization.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/tests/test_shape_reference.py
- [[Golden shape for the normalized Ozon composer search tiles.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_shape_reference.py
- [[Read the floor out of the CI workflow so this check enforces the same number CI…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[Run the offline suite with coverage and read the TOTAL percentage.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[Variant-aware shape goldens for Cian sale, rent and daily offers.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/cian-connector/tests/test_shape_reference.py
- [[_collected()]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_test_count.py
- [[_documented_floor()]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[_measured_coverage()]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[_signature()]] - code - mcp-servers/ru-marketplace-mcp/packages/cian-connector/tests/test_shape_reference.py
- [[check_coverage_floor.py]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[check_test_count.py]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_test_count.py
- [[cian-connectorteststest_shape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/cian-connector/tests/test_shape_reference.py
- [[detmir-connectorteststest_shape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/detmir-connector/tests/test_shape_reference.py
- [[main()_16]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_coverage_floor.py
- [[main()_17]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_test_count.py
- [[megamarket-connectorteststest_shape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/tests/test_shape_reference.py
- [[ozon-connectorteststest_shape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_shape_reference.py
- [[ozon_connector__init__.py]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/src/ozon_connector/__init__.py
- [[parametrize_21]] - code
- [[pathlib]] - concept
- [[test_card_normalization_matches_shape_golden()]] - code - mcp-servers/ru-marketplace-mcp/packages/detmir-connector/tests/test_shape_reference.py
- [[test_daily_golden_keeps_explicit_day_unit()]] - code - mcp-servers/ru-marketplace-mcp/packages/cian-connector/tests/test_shape_reference.py
- [[test_live_composer_normalization_matches_shape_golden()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_shape_reference.py
- [[test_live_search_normalization_matches_shape_golden()]] - code - mcp-servers/ru-marketplace-mcp/packages/megamarket-connector/tests/test_shape_reference.py
- [[test_partial_collection_with_errors_is_not_a_valid_count()]] - code - mcp-servers/ru-marketplace-mcp/scripts/test_test_count_gate.py
- [[test_rent_golden_keeps_period_and_deposit_variants()]] - code - mcp-servers/ru-marketplace-mcp/packages/cian-connector/tests/test_shape_reference.py
- [[test_sale_rent_daily_fixtures_preserve_common_offer_shape()]] - code - mcp-servers/ru-marketplace-mcp/packages/cian-connector/tests/test_shape_reference.py
- [[test_search_normalization_matches_shape_golden()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_shape_reference.py
- [[test_successful_collection_returns_selected_count()]] - code - mcp-servers/ru-marketplace-mcp/scripts/test_test_count_gate.py
- [[test_test_count_gate.py]] - code - mcp-servers/ru-marketplace-mcp/scripts/test_test_count_gate.py
- [[wb-connectorteststest_shape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/tests/test_shape_reference.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/pathlib
SORT file.name ASC
```

## Connections to other communities
- 14 edges to [[_COMMUNITY_json]]
- 8 edges to [[_COMMUNITY_shape_signature]]
- 5 edges to [[_COMMUNITY_resilience.py]]
- 3 edges to [[_COMMUNITY_mcp_wire.py]]
- 3 edges to [[_COMMUNITY_domtest.py]]
- 3 edges to [[_COMMUNITY_types]]
- 2 edges to [[_COMMUNITY_test_search_parser_live.py]]
- 2 edges to [[_COMMUNITY_ozon-connectorteststest_server.py]]
- 2 edges to [[_COMMUNITY_cian-connectorteststest_server.py]]
- 2 edges to [[_COMMUNITY_megamarket-connectorteststest_parser_live.py]]
- 2 edges to [[_COMMUNITY_test_check_provenance_gate.py]]
- 2 edges to [[_COMMUNITY_test_card_extractor_live_dom.py]]
- 2 edges to [[_COMMUNITY_citilink-connectorteststest_card_extractor_dom.py]]
- 2 edges to [[_COMMUNITY_detmir-connectorteststest_parser_live.py]]
- 2 edges to [[_COMMUNITY_pytest]]
- 2 edges to [[_COMMUNITY_e2e_stdio_check.py]]
- 2 edges to [[_COMMUNITY_aliexpress-connectorteststest_parser_live.py]]
- 2 edges to [[_COMMUNITY_dns-connectorteststest_search_extractor_dom.py]]
- 1 edge to [[_COMMUNITY_test_dependency_parity.py]]
- 1 edge to [[_COMMUNITY_test_search_login_wall_live_dom.py]]
- 1 edge to [[_COMMUNITY_test_card_verification_records.py]]
- 1 edge to [[_COMMUNITY_test_model_routing_eval.py]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_shape_reference.py]]
- 1 edge to [[_COMMUNITY_test_ssr.py]]
- 1 edge to [[_COMMUNITY_compare-connectorteststest_server.py]]
- 1 edge to [[_COMMUNITY_test_handoff_liveness_consistency.py]]
- 1 edge to [[_COMMUNITY_test_http_tier.py]]
- 1 edge to [[_COMMUNITY_test_dsh_bundle.py]]
- 1 edge to [[_COMMUNITY_check_no_print.py]]
- 1 edge to [[_COMMUNITY_check_versions.py]]
- 1 edge to [[_COMMUNITY_taobao-connectorteststest_search_extractor_dom.py]]
- 1 edge to [[_COMMUNITY_test_stdio_probe.py]]
- 1 edge to [[_COMMUNITY_taobao-connectorteststest_card_extractor_dom.py]]
- 1 edge to [[_COMMUNITY_wb-connectorteststest_parser_live.py]]
- 1 edge to [[_COMMUNITY_ozon_connectorserver.py]]
- 1 edge to [[_COMMUNITY_test_anti_bot_challenge_dom.py]]
- 1 edge to [[_COMMUNITY_test_live_payload_contract.py]]
- 1 edge to [[_COMMUNITY_chrome_cdp.py]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_search_extractor_live_dom.py]]
- 1 edge to [[_COMMUNITY_test_distribution_contract.py]]
- 1 edge to [[_COMMUNITY_StdioProbe]]
- 1 edge to [[_COMMUNITY_test_search_offer_integrity.py]]
- 1 edge to [[_COMMUNITY_test_cdp_transport.py]]
- 1 edge to [[_COMMUNITY_test_storefront_search.py]]
- 1 edge to [[_COMMUNITY_test_helpers.py]]
- 1 edge to [[_COMMUNITY_backup-state.py]]
- 1 edge to [[_COMMUNITY_detmir-connectorteststest_server.py]]
- 1 edge to [[_COMMUNITY_test_cli.py]]
- 1 edge to [[_COMMUNITY_test_ci_concurrency.py]]
- 1 edge to [[_COMMUNITY_process.py]]
- 1 edge to [[_COMMUNITY_test_chrome_cdp.py]]
- 1 edge to [[_COMMUNITY_citilink-connectorteststest_search_extractor_dom.py]]
- 1 edge to [[_COMMUNITY_test_skills_parity.py]]
- 1 edge to [[_COMMUNITY_model_routing_eval.py]]
- 1 edge to [[_COMMUNITY_test_public_contract_snapshot.py]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_search_extractor_dom.py]]
- 1 edge to [[_COMMUNITY_yandex-connectorteststest_server.py]]

## Top bridge nodes
- [[pathlib]] - degree 76, connects to 55 communities
- [[cian-connectorteststest_shape_reference.py]] - degree 9, connects to 3 communities
- [[test_test_count_gate.py]] - degree 8, connects to 3 communities
- [[detmir-connectorteststest_shape_reference.py]] - degree 6, connects to 3 communities
- [[megamarket-connectorteststest_shape_reference.py]] - degree 6, connects to 3 communities