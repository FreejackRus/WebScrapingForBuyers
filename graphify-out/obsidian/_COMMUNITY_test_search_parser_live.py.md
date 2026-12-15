---
type: community
cohesion: 0.22
members: 13
---

# test_search_parser_live.py

**Cohesion:** 0.22 - loosely connected
**Members:** 13 nodes

## Members
- [[The Ozon search parse path against a LIVE captured composer payload.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[The display strings the live tiles carry must coerce to the numbers the page…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[The tile carries the raw label («N шт осталось» or nothing); mapping it to…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[_items()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[compareozon_card chain depends on card_input surviving the parse.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_live_composer_payload_parses_to_the_three_tiles()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_live_price_strings_parse_to_the_displayed_numbers()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_live_stock_labels_survive_the_parse_verbatim()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_live_tiles_carry_a_canonical_card_input()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_live_tiles_carry_the_first_gallery_photo()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_search_parser_live.py]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[test_tile_image_skips_non_https_and_junk()]] - code - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py
- [[tileImage.items0.image.link is the photo Ozon shows on the tile.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/ozon-connector/tests/test_search_parser_live.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/test_search_parser_livepy
SORT file.name ASC
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_pathlib]]
- 1 edge to [[_COMMUNITY_coerce_price]]
- 1 edge to [[_COMMUNITY_json]]
- 1 edge to [[_COMMUNITY_resilience.py]]

## Top bridge nodes
- [[test_search_parser_live.py]] - degree 12, connects to 3 communities
- [[test_live_price_strings_parse_to_the_displayed_numbers()]] - degree 4, connects to 1 community