---
type: community
cohesion: 0.07
members: 41
---

# transport/__init__.py

**Cohesion:** 0.07 - loosely connected
**Members:** 41 nodes

## Members
- [[dot-__init__()_5]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/http_tier.py
- [[A response body exceeded the configured byte cap and was abandoned.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/http_tier.py
- [[BodyTooLargeError]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/http_tier.py
- [[CDP navigation budget bounded concurrency, per-host serialization, refusals.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[Diagnostics for the process-wide budget (used by selfcheck-style tools).]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[Exception]] - code
- [[Raw CDP owns its target even when discovery or attachment fails.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[Response]] - code
- [[Stream ``response`` into text, refusing to buffer past ``max_bytes``. The…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/http_tier.py
- [[Tests for ``get_text_budgeted`` — the wall-clock-bounded HTTP read. These…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_http_tier_budgeted.py
- [[The permit covers the navigation, not the page's lifetime.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[The process-wide budget, built from the environment on first use.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[Transport tiers shared by every connector. Two tiers, tried in cost order…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/__init__.py
- [[_env_float()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[_env_int()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[assert_owned_target_closed()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[both()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[budget_snapshot()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[cdp_budget.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[contextlib]] - concept
- [[httpx]] - concept
- [[io]] - concept
- [[navigation_budget()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[open_page and the navigation budget, together — the integration the review…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[parametrize_7]] - code
- [[read_capped_text()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/http_tier.py
- [[run()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[test_a_navigation_that_succeeds_does_not_trip_the_breaker()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[test_a_non_http_url_is_refused_before_any_permit_is_taken()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[test_budget_snapshot_helper_reads_the_process_budget()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_cdp_budget.py
- [[test_chrome_cdp_raw_lifecycle.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[test_different_hosts_are_independent()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[test_http_tier_budgeted.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_http_tier_budgeted.py
- [[test_open_page_budget_integration.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[test_raw_cleanup_is_bounded_and_preserves_original_failure()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[test_raw_target_closed_after_every_postcreation_failure()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[test_raw_target_closed_once_on_success()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_chrome_cdp_raw_lifecycle.py
- [[test_the_host_slot_is_free_while_the_page_is_open()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[test_two_pages_for_one_host_can_be_open_at_the_same_time()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_open_page_budget_integration.py
- [[transport__init__.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/__init__.py
- [[urllib_request]] - concept

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/transport/__init__py
SORT file.name ASC
```

## Connections to other communities
- 16 edges to [[_COMMUNITY_json]]
- 15 edges to [[_COMMUNITY_get_text_budgeted]]
- 5 edges to [[_COMMUNITY_test_cdp_budget.py]]
- 5 edges to [[_COMMUNITY_chrome_cdp.py]]
- 4 edges to [[_COMMUNITY_test_http_tier.py]]
- 4 edges to [[_COMMUNITY_NavigationBudget]]
- 4 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 4 edges to [[_COMMUNITY_TransportDownError]]
- 3 edges to [[_COMMUNITY_test_review_regressions.py]]
- 3 edges to [[_COMMUNITY_pytest]]
- 2 edges to [[_COMMUNITY_detmir_connectorserver.py]]
- 2 edges to [[_COMMUNITY_lamoda_connectorserver.py]]
- 2 edges to [[_COMMUNITY_mcp-coreteststest_browser_handoff.py]]
- 2 edges to [[_COMMUNITY_test_handoff_liveness_consistency.py]]
- 2 edges to [[_COMMUNITY_test_handoff_reporting.py]]
- 2 edges to [[_COMMUNITY_ozon_connectorserver.py]]
- 2 edges to [[_COMMUNITY_pydantic]]
- 2 edges to [[_COMMUNITY_types]]
- 1 edge to [[_COMMUNITY_Slot]]
- 1 edge to [[_COMMUNITY_fake_browser]]
- 1 edge to [[_COMMUNITY_raw_browser]]
- 1 edge to [[_COMMUNITY_browser_handoff.py]]
- 1 edge to [[_COMMUNITY_test_chrome_cdp.py]]
- 1 edge to [[_COMMUNITY_test_chrome_cdp_snapshot.py]]
- 1 edge to [[_COMMUNITY_test_chrome_cdp_stealth.py]]
- 1 edge to [[_COMMUNITY_e2e_stdio_check.py]]
- 1 edge to [[_COMMUNITY_test_storefront_search.py]]
- 1 edge to [[_COMMUNITY_test_helpers.py]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_server.py]]

## Top bridge nodes
- [[transport__init__.py]] - degree 34, connects to 19 communities
- [[contextlib]] - degree 13, connects to 9 communities
- [[httpx]] - degree 10, connects to 9 communities
- [[cdp_budget.py]] - degree 21, connects to 7 communities
- [[test_chrome_cdp_raw_lifecycle.py]] - degree 14, connects to 4 communities