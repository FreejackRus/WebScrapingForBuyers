---
type: community
cohesion: 0.20
members: 10
---

# Slot

**Cohesion:** 0.20 - loosely connected
**Members:** 10 nodes

## Members
- [[dot-neutral()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[dot-ok()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[dot-refused()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[dot-release()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[Give the slot back. Idempotent, and separate from the outcome. The permit…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[One navigation permit. Report the outcome so the breaker can learn.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[Slot]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[The navigation ended for a reason that is neither success nor refusal. Our own…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[The navigation produced a usable page forget this host's refusals.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py
- [[The navigation was refused (4xx5xxblockauth) as reported by the caller. A…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/src/mcp_core/transport/cdp_budget.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/Slot
SORT file.name ASC
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_NavigationBudget]]
- 1 edge to [[_COMMUNITY_transport__init__.py]]

## Top bridge nodes
- [[Slot]] - degree 8, connects to 2 communities