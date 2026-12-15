---
type: community
cohesion: 0.07
members: 35
---

# dns-connector/tests/test_search_extractor_dom.py

**Cohesion:** 0.07 - loosely connected
**Members:** 35 nodes

## Members
- [[A cache entry written by the previous build must not start answering nulls.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[A dead listing must not rank as the cheapest option in compare_prices.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[An old price under the current one is a drifted read, not a discount.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[DNS-Shop MCP connector.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/src/dns_connector/__init__.py
- [[End to end over the real DOM extractor JS - Python mapping - wire shape.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[Guard the exact mechanism of the original bug. ``closest()`` tests the element…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[If the strikethrough ever glues onto the price, fail loud rather than invent.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[Real display strings from the live tiles, including the ones that broke.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[Regression tests for the DNS card extractor on a captured card page. Captured…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[Regression tests for the DNS searchcard extractors, on a real captured DOM.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[Run the connector's real extractor over the captured markup. Skips rather than…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[The extractor finds both tiles and reads the prices the page displayed.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[_extract()_11]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[_extract()_12]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[`.product-buy__prev` renders 54 999 with no ₽ — the old filter missed it.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[dns-connectorteststest_card_extractor_dom.py]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[dns-connectorteststest_search_extractor_dom.py]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[dns_connector__init__.py]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/src/dns_connector/__init__.py
- [[test_availability_fallback_reads_text_content_not_inner_text()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[test_availability_is_read_from_the_avail_wrap()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[test_card_extractor_reads_the_product_card()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[test_card_mapping_produces_the_wire_shape()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[test_concatenated_price_blob_is_refused_not_guessed()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_legacy_numeric_payload_still_maps()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_old_price_without_a_currency_glyph_is_still_parsed()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_price_text_shapes_seen_on_dns()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_search_extractor_ignores_the_instalment_line()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_search_extractor_reads_the_real_grid()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_search_items_match_the_prices_on_the_page()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_strikethrough_below_current_price_is_dropped()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_the_instalment_line_is_never_the_card_price()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[test_tile_root_is_not_the_image_anchor()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[test_zero_price_is_none_never_zero()]] - code - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py
- [[«от 5 751 ₽ мес.» is the smallest number on the card — a body-scan minimum…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_card_extractor_dom.py
- [[«от 5 751 ₽ мес.» must never be mistaken for the price. This is the regression…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/dns-connector/tests/test_search_extractor_dom.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/dns-connector/tests/test_search_extractor_dompy
SORT file.name ASC
```

## Connections to other communities
- 7 edges to [[_COMMUNITY_domtest.py]]
- 2 edges to [[_COMMUNITY_pytest]]
- 2 edges to [[_COMMUNITY_pathlib]]
- 1 edge to [[_COMMUNITY_dns-connectorteststest_server.py]]

## Top bridge nodes
- [[dns-connectorteststest_search_extractor_dom.py]] - degree 16, connects to 3 communities
- [[dns-connectorteststest_card_extractor_dom.py]] - degree 11, connects to 3 communities
- [[dns_connector__init__.py]] - degree 5, connects to 2 communities
- [[_extract()_11]] - degree 7, connects to 1 community
- [[_extract()_12]] - degree 7, connects to 1 community