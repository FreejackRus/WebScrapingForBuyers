---
type: community
cohesion: 0.18
members: 15
---

# lamoda-connector/tests/test_shape_reference.py

**Cohesion:** 0.18 - loosely connected
**Members:** 15 nodes

## Members
- [[A family is present when some signature entry extends one of its paths. Entries…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/shape_reference.py
- [[Path]] - code
- [[Reference shape signature for the Lamoda search extractor, pinned to the…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[Reference shape signature for the Lamoda search extractor. Generated from the…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/shape_reference.py
- [[The drift the wiring exists to catch every price shape gone at once. Red…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[The required families that have no member present in the signature.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/shape_reference.py
- [[The selfcheck compares live payloads against SEARCH_SHAPE_REFERENCE; the…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[_extract()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[_family_present()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/shape_reference.py
- [[lamoda-connectorteststest_shape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[lamoda_connectorshape_reference.py]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/shape_reference.py
- [[missing_required_families()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/src/lamoda_connector/shape_reference.py
- [[test_live_search_shape_matches_the_selfcheck_registry()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[test_missing_required_families_sees_a_lost_price_family()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py
- [[test_search_payload_shape_matches_the_capture()]] - code - mcp-servers/ru-marketplace-mcp/packages/lamoda-connector/tests/test_shape_reference.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/lamoda-connector/tests/test_shape_referencepy
SORT file.name ASC
```

## Connections to other communities
- 3 edges to [[_COMMUNITY_domtest.py]]
- 3 edges to [[_COMMUNITY_lamoda_connectorserver.py]]
- 2 edges to [[_COMMUNITY_shape_signature]]
- 1 edge to [[_COMMUNITY_resilience.py]]
- 1 edge to [[_COMMUNITY_json]]
- 1 edge to [[_COMMUNITY_pytest]]
- 1 edge to [[_COMMUNITY_pathlib]]
- 1 edge to [[_COMMUNITY_lamoda-connectorteststest_search_extractor_live_dom.py]]

## Top bridge nodes
- [[lamoda-connectorteststest_shape_reference.py]] - degree 11, connects to 5 communities
- [[lamoda_connectorshape_reference.py]] - degree 6, connects to 2 communities
- [[missing_required_families()]] - degree 7, connects to 1 community
- [[_extract()]] - degree 6, connects to 1 community
- [[test_live_search_shape_matches_the_selfcheck_registry()]] - degree 5, connects to 1 community