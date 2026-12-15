---
type: community
cohesion: 0.13
members: 29
---

# aliexpress_connector/server.py

**Cohesion:** 0.13 - loosely connected
**Members:** 29 nodes

## Members
- [[(price, old_price) from the sticky-offer module, symmetric with tiles. The…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[(price, old_price, coupon_price) for a SEARCH tile. Measured against the live…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[AliExpress MCP connector. AliExpress gates its site behind x5sec, Alibaba's JS…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[AliSelfcheckResponse]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/models_output.py
- [[Any_3]] - code
- [[Keep only a real https photo URL; lazy placeholders are data URIs.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Map one extracted tile onto the wire shape, prices parsed in Python.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Open the item in a NEW TAB from the loaded landing page and read its DOM.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Open the search URL in the operator's Chrome and extract tiles.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Pull the item id out of an aliexpress.ru URL or a bare numeric id. Host-checked…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Space this source's requests out, and back off if it refused us. Reads…_1]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Split glyph-attached candidates into (regular prices, coupon value). Returns…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[Structural drift canary for AliExpress (tri-state). Renders one live search and…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[The x5sec challenge page is a transport verdict, not data.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_aliexpress_selfcheck_impl()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_card_prices()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_cdp_card()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_cdp_render_search()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_challenge_error()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_extract_item_id()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_https_image_url()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_is_punish()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_item_from_payload()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_polite_wait()_1]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_scored_prices()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_tile_prices()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[_unwrap_extract()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[aliexpress_connectorserver.py]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py
- [[aliexpress_selfcheck()]] - code - mcp-servers/ru-marketplace-mcp/packages/aliexpress-connector/src/aliexpress_connector/server.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/aliexpress_connector/serverpy
SORT file.name ASC
```

## Connections to other communities
- 13 edges to [[_COMMUNITY_aliexpress_card]]
- 12 edges to [[_COMMUNITY_json]]
- 6 edges to [[_COMMUNITY_aliexpress_connectormodels_output.py]]
- 6 edges to [[_COMMUNITY_TransportDownError]]
- 4 edges to [[_COMMUNITY_chrome_cdp.py]]
- 2 edges to [[_COMMUNITY_wb_connectorserver.py]]
- 2 edges to [[_COMMUNITY_pydantic]]
- 2 edges to [[_COMMUNITY_functools]]
- 2 edges to [[_COMMUNITY_ozon_connectorserver.py]]
- 1 edge to [[_COMMUNITY_log_event]]
- 1 edge to [[_COMMUNITY_Anti-bot reality, source by source]]
- 1 edge to [[_COMMUNITY_AliExpress connector]]
- 1 edge to [[_COMMUNITY_ru-marketplace-mcp]]
- 1 edge to [[_COMMUNITY_English version]]
- 1 edge to [[_COMMUNITY_AliExpress connector_1]]
- 1 edge to [[_COMMUNITY_prices_from_tile]]

## Top bridge nodes
- [[aliexpress_connectorserver.py]] - degree 44, connects to 8 communities
- [[aliexpress_selfcheck()]] - degree 12, connects to 8 communities
- [[_cdp_card()]] - degree 12, connects to 3 communities
- [[_item_from_payload()]] - degree 8, connects to 3 communities
- [[_cdp_render_search()]] - degree 8, connects to 2 communities