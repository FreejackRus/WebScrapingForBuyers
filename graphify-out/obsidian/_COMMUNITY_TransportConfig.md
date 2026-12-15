---
type: community
cohesion: 0.33
members: 6
---

# TransportConfig

**Cohesion:** 0.33 - loosely connected
**Members:** 6 nodes

## Members
- [[dot-is_http()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/runtime.py
- [[dot-is_loopback()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/runtime.py
- [[Resolved transport selection for one server launch. ``host````port````path``…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/runtime.py
- [[TransportConfig]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/runtime.py
- [[True when the HTTP bind host is reachable only from this machine.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/runtime.py
- [[True when this selection runs over the network rather than stdio.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/runtime.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/TransportConfig
SORT file.name ASC
```

## Connections to other communities
- 1 edge to [[_COMMUNITY_resolve_transport]]
- 1 edge to [[_COMMUNITY_log_event]]
- 1 edge to [[_COMMUNITY_json]]

## Top bridge nodes
- [[TransportConfig]] - degree 6, connects to 3 communities