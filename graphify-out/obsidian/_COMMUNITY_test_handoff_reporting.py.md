---
type: community
cohesion: 0.13
members: 23
---

# test_handoff_reporting.py

**Cohesion:** 0.13 - loosely connected
**Members:** 23 nodes

## Members
- [[A lease only survives while the challenge does, so resume means still…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[Existing callers keep their two-tuple; nothing is forced on them.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[Explaining a caller's own expired handle leaks nothing; a foreign one stays…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[R3 (2026-09-18) a resumed read must say what changed, and a refusal must say…]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[Still challenged on the first read, cleared afterwards — the resume that worked.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[Still challenged, same data every time — the 'nothing changed' case.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[The interesting case same owned page, challenge gone, data moved on.]] - rationale - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[blocked()_2]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[blocked_stable()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[blocked_then_clear()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[browser()_5]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[call()_2]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[fixture_29]] - code
- [[open_page()_6]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[pending()_4]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_a_busy_page_explains_itself_and_hints_when_to_retry()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_a_first_read_says_it_resumed_nothing_and_changed_nothing_unknown()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_a_full_registry_names_that_reason_instead_of_merely_busy()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_a_resumed_read_with_identical_data_says_nothing_changed()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_an_unknown_handle_stays_opaque_but_an_expired_one_explains()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_handoff_reporting.py]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_the_note_is_optional()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py
- [[test_the_resume_that_clears_the_challenge_reports_both_facts()]] - code - mcp-servers/ru-marketplace-mcp/packages/mcp-core/tests/test_handoff_reporting.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/test_handoff_reportingpy
SORT file.name ASC
```

## Connections to other communities
- 2 edges to [[_COMMUNITY_TransportDownError]]
- 2 edges to [[_COMMUNITY_transport__init__.py]]
- 1 edge to [[_COMMUNITY_json]]
- 1 edge to [[_COMMUNITY_pytest]]
- 1 edge to [[_COMMUNITY_types]]
- 1 edge to [[_COMMUNITY_test_handoff_liveness_consistency.py]]

## Top bridge nodes
- [[test_handoff_reporting.py]] - degree 20, connects to 6 communities
- [[test_an_unknown_handle_stays_opaque_but_an_expired_one_explains()]] - degree 5, connects to 1 community