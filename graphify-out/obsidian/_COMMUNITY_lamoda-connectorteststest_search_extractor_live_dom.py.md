---
type: community
cohesion: 0.24
members: 11
---

# lamoda-connector/tests/test_search_extractor_live_dom.py

**Cohesion:** 0.24 - loosely connected
**Members:** 11 nodes

## Members
- [[Extractor JS - Python mapping - LamodaSearchItemOut over the live DOM.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[Lamoda MCP connector.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/__init__.py
- [[Sizes, rating and the promo timer all live inside the tile. The old price must…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[The Lamoda search extractor against a LIVE captured grid. Companion to…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[The badge lives inside the image anchor; the title must not.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[_items()_3]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[lamoda-connectorteststest_search_extractor_live_dom.py]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[lamoda_connector__init__.py]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/__init__.py
- [[test_live_items_carry_the_wire_shape()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[test_live_prices_survive_the_tile_noise()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py
- [[test_live_titles_are_product_names_not_discount_badges()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_search_extractor_live_dom.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/lamoda-connector/tests/test_search_extractor_live_dompy
SORT file.name ASC
```

## Connections to other communities
- 3 edges to [[_COMMUNITY_domtest.py]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_shape_reference.py]]
- 1 edge to [[_COMMUNITY_json]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_search_extractor_dom.py]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_server.py]]
- 1 edge to [[_COMMUNITY_pytest]]
- 1 edge to [[_COMMUNITY_pathlib]]

## Top bridge nodes
- [[lamoda_connector__init__.py]] - degree 6, connects to 4 communities
- [[lamoda-connectorteststest_search_extractor_live_dom.py]] - degree 9, connects to 3 communities
- [[_items()_3]] - degree 6, connects to 1 community