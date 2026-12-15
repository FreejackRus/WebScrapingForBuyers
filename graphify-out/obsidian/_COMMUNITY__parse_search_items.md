---
type: community
cohesion: 0.18
members: 15
---

# _parse_search_items

**Cohesion:** 0.18 - loosely connected
**Members:** 15 nodes

## Members
- [[Any_5]] - code
- [[Best-effort extraction of items + total from a jsitems payload. The endpoint…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[Document GET so the jar gets Avito cookies before the items XHR.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[First listing photo. Avito ships each image as a size map ``{208x156 url,…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[Read a curl_cffi response with the same body cap as the old one-shot GET.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[The firewall JSON must not silently yield a plausible empty result.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_contract.py
- [[Tier-1 warmed session + X-Source XHR; one JSON-439 firewallPow retry.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_first_image_url()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_open_curl_session()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_parse_search_items()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_read_capped_response()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_session_xhr_get()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_sync_curl_get()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[_warmup_avito_session()]] - code - mcp-servers/ru-marketplace-mcp/packages/avito-connector/src/avito_connector/server.py
- [[test_avito_firewall_body_is_not_parsed_as_items()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_contract.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/_parse_search_items
SORT file.name ASC
```

## Connections to other communities
- 11 edges to [[_COMMUNITY_avito_connectorserver.py]]
- 3 edges to [[_COMMUNITY_log_event]]
- 2 edges to [[_COMMUNITY_firewall_pow.py]]
- 2 edges to [[_COMMUNITY__posted_at]]
- 2 edges to [[_COMMUNITY_test_live_payload_contract.py]]
- 2 edges to [[_COMMUNITY__RawCdpPage]]
- 1 edge to [[_COMMUNITY_shape_signature]]

## Top bridge nodes
- [[_parse_search_items()]] - degree 13, connects to 5 communities
- [[_sync_curl_get()]] - degree 9, connects to 4 communities
- [[Any_5]] - degree 8, connects to 2 communities
- [[_read_capped_response()]] - degree 6, connects to 2 communities
- [[_warmup_avito_session()]] - degree 5, connects to 1 community