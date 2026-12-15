---
type: community
cohesion: 0.16
members: 16
---

# test_check_provenance_gate.py

**Cohesion:** 0.16 - loosely connected
**Members:** 16 nodes

## Members
- [[A mismatched pin must fail, and name both hashes.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[Every (provenance, fixture, declared sha256) triple we can check.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_provenance.py
- [[Path_8]] - code
- [[The allowlist must not outlive the problem it tolerates.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[The provenance gate must catch a pin that no longer describes its file.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[Verify every fixture's sha256 pin against the fixture itself. A provenance file…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/check_provenance.py
- [[check()_1]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_provenance.py
- [[check_provenance.py]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_provenance.py
- [[hashlib]] - concept
- [[main()_5]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_provenance.py
- [[pins()]] - code - mcp-servers/ru-marketplace-mcp/scripts/check_provenance.py
- [[test_a_matching_pin_is_silent()]] - code - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[test_a_quarantined_pin_that_starts_matching_is_reported()]] - code - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[test_a_stale_pin_is_reported()]] - code - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[test_check_provenance_gate.py]] - code - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py
- [[test_the_repository_passes_the_gate()]] - code - mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/test_check_provenance_gatepy
SORT file.name ASC
```

## Connections to other communities
- 4 edges to [[_COMMUNITY_json]]
- 2 edges to [[_COMMUNITY_pathlib]]
- 1 edge to [[_COMMUNITY_browser_handoff.py]]
- 1 edge to [[_COMMUNITY_firewall_pow.py]]
- 1 edge to [[_COMMUNITY_mcp_wire.py]]
- 1 edge to [[_COMMUNITY_backup-state.py]]

## Top bridge nodes
- [[hashlib]] - degree 6, connects to 4 communities
- [[test_check_provenance_gate.py]] - degree 11, connects to 2 communities
- [[check_provenance.py]] - degree 8, connects to 2 communities