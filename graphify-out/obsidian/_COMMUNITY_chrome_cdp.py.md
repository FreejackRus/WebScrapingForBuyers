---
type: community
cohesion: 0.05
members: 64
---

# chrome_cdp.py

**Cohesion:** 0.05 - loosely connected
**Members:** 64 nodes

## Members
- [[3. Browser-резильентность для MCP (пулы вкладок, ownership, fan-out)]] - document - mcp-servers/ru-marketplace-mcp/work/v23-research/external-approaches.md
- [[A blockautherror status came back for the main document. Carries status and…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Authenticated transport drive the operator's own Chrome over CDP. Several…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Browser]] - code
- [[BrowserContext]] - code
- [[ChromeChromium executables to try, most preferred first.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Connect to the operator's Chrome over CDP, auto-starting it if needed.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Count page targets via the CDP HTTP endpoint (no websocket needed).]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Diagnose why a CDP source's search extractor found nothing. ``drift_detected``…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[Health-check the CDP session itself, for operator-facing diagnostics. Answers…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Hide scraping-profile Chrome windows (Windows and macOS, best-effort). Only…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Make sure Chrome is listening on the CDP endpoint, auto-starting if needed.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Megamarket answers JSON, not HTML, so the DOM probe cannot see it. Its drift…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[NavBlocked]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Open a tab in ``ctx`` — in the background when stealth is on.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Open a tab on ``url`` in the operator's Chrome, yield it, then close it.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Open a tab over raw CDP, mirroring open_page's guarantees.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[PIDs of Chrome processes bound to our scraping profile (Windows, macOS). Any…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Page]] - code
- [[Path_13]] - code
- [[Platform-appropriate location for the dedicated scraping profile.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Platform-appropriate one-liner for getting CDP running.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Quick TCP probe is something already listening on the CDP endpoint]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Spawn Chrome with remote debugging enabled. Returns ``(ok, detail)``.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[The browser websocket URL, rewritten to the host we actually dial.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Turn the raw structure into the one sentence the operator needs.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[Where the CDP client dials. Defaults to loopback. ``CHROME_CDP_HOST`` exists…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[Yield the profile's default context, cookies and all.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_attempt_live_capture()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/server.py
- [[_browser_ws_url()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_cdp_port_open()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_chrome_candidates()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_default_profile_dir()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_ensure_cdp_running()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_find_chrome()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_hide_chrome_windows()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_host_from_env()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_new_tab()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_on_response()]] - code - mcp-servers/ru-marketplace-mcp/packages/wb-connector/src/wb_connector/server.py
- [[_playwright_page()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_port_from_env()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_raw_cdp_page()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_raw_page_count()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_running_as_root()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_scraping_profile_pids()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_start_chrome_with_cdp()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[_verdict()]] - code - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[binascii]] - concept
- [[callback()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[cdp_setup_hint()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[chrome_cdp.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[diagnose()]] - code - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[diagnose_drift.py]] - code - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[diagnose_megamarket()]] - code - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[get_browser()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[get_context()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[main()_13]] - code - mcp-servers/ru-marketplace-mcp/scripts/diagnose_drift.py
- [[math]] - concept
- [[open_page()_2]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[playwright_async_api]] - concept
- [[probe_session()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/chrome_cdp.py
- [[shutil]] - concept
- [[urllib_parse]] - concept
- [[websockets]] - concept

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/chrome_cdppy
SORT file.name ASC
```

## Connections to other communities
- 21 edges to [[_COMMUNITY_json]]
- 11 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 8 edges to [[_COMMUNITY__check_final_host]]
- 8 edges to [[_COMMUNITY_PageLike]]
- 7 edges to [[_COMMUNITY_taobao_connectorserver.py]]
- 6 edges to [[_COMMUNITY_lamoda_connectorserver.py]]
- 6 edges to [[_COMMUNITY_ozon_connectorserver.py]]
- 5 edges to [[_COMMUNITY_cian_connectorserver.py]]
- 5 edges to [[_COMMUNITY_citilink_connectorserver.py]]
- 5 edges to [[_COMMUNITY_log_event]]
- 5 edges to [[_COMMUNITY_browser_handoff.py]]
- 5 edges to [[_COMMUNITY_transport__init__.py]]
- 4 edges to [[_COMMUNITY_avito_connectorserver.py]]
- 4 edges to [[_COMMUNITY_aliexpress_connectorserver.py]]
- 3 edges to [[_COMMUNITY__RawCdpPage]]
- 2 edges to [[_COMMUNITY_aliexpress_card]]
- 2 edges to [[_COMMUNITY_TransportDownError]]
- 2 edges to [[_COMMUNITY_shape_signature]]
- 2 edges to [[_COMMUNITY_resilience.py]]
- 2 edges to [[_COMMUNITY_pydantic]]
- 1 edge to [[_COMMUNITY_Authenticated transport driving your own Chrome]]
- 1 edge to [[_COMMUNITY_v2.0.0 Security  privacy research]]
- 1 edge to [[_COMMUNITY_Architecture]]
- 1 edge to [[_COMMUNITY_ssr.py]]
- 1 edge to [[_COMMUNITY_domtest.py]]
- 1 edge to [[_COMMUNITY_detmir_connectorserver.py]]
- 1 edge to [[_COMMUNITY_megamarket-connectorteststest_parser_live.py]]
- 1 edge to [[_COMMUNITY_cdp-proxy.py]]
- 1 edge to [[_COMMUNITY_wb-connectorteststest_parser_live.py]]
- 1 edge to [[_COMMUNITY_Внешние подходы native vision, challenge UX, browser-резильентность]]
- 1 edge to [[_COMMUNITY_pathlib]]
- 1 edge to [[_COMMUNITY_StdioProbe]]
- 1 edge to [[_COMMUNITY_detmir-connectorteststest_parser_live.py]]
- 1 edge to [[_COMMUNITY_e2e_stdio_check.py]]
- 1 edge to [[_COMMUNITY_test_resilience_properties.py]]
- 1 edge to [[_COMMUNITY_detmir-connectorteststest_server.py]]

## Top bridge nodes
- [[chrome_cdp.py]] - degree 68, connects to 18 communities
- [[open_page()_2]] - degree 25, connects to 14 communities
- [[NavBlocked]] - degree 26, connects to 13 communities
- [[urllib_parse]] - degree 16, connects to 13 communities
- [[math]] - degree 11, connects to 10 communities