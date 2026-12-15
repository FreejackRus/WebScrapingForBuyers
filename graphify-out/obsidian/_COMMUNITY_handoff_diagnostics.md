---
type: community
cohesion: 0.33
members: 7
---

# handoff_diagnostics

**Cohesion:** 0.33 - loosely connected
**Members:** 7 nodes

## Members
- [[Drop a retained page that nobody touched for this long. Clamped to the…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py
- [[Lifetime of a retained page, in seconds (0 = retention off).]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py
- [[Read-only view of the lease registry — never opens, resumes or closes a tab.…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py
- [[_duration_s()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py
- [[_env_seconds()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py
- [[_idle_s()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py
- [[handoff_diagnostics()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/browser_handoff.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/handoff_diagnostics
SORT file.name ASC
```

## Connections to other communities
- 8 edges to [[_COMMUNITY_browser_handoff.py]]
- 1 edge to [[_COMMUNITY__resume_note]]

## Top bridge nodes
- [[handoff_diagnostics()]] - degree 7, connects to 2 communities
- [[_idle_s()]] - degree 6, connects to 1 community
- [[_duration_s()]] - degree 5, connects to 1 community
- [[_env_seconds()]] - degree 2, connects to 1 community