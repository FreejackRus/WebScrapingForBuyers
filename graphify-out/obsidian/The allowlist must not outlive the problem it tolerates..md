---
source_file: "mcp-servers/ru-marketplace-mcp/packages/marketplace-connector/tests/test_check_provenance_gate.py"
type: "rationale"
community: "test_check_provenance_gate.py"
location: "L60"
tags:
  - graphify/rationale
  - graphify/EXTRACTED
  - community/test_check_provenance_gatepy
---

# The allowlist must not outlive the problem it tolerates.

## Connections
- [[test_a_quarantined_pin_that_starts_matching_is_reported()]] - `rationale_for` [EXTRACTED]

#graphify/rationale #graphify/EXTRACTED #community/test_check_provenance_gatepy