---
type: community
cohesion: 0.10
members: 32
---

# StdioProbe

**Cohesion:** 0.10 - loosely connected
**Members:** 32 nodes

## Members
- [[dot-__enter__()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-__exit__()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-__init__()_22]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-_close_pipe()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-_failure()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-_put_line()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-_read_stderr()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-_read_stdout()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-_start_readers()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-close()_3]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-initialize()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-list_tools()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-message()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-response()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-send()_3]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[dot-stderr()]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[BinaryIO]] - code
- [[Drain both pipes concurrently; only the queue read waits for a deadline. Each…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[Measure stdio startup initialize + toolslist latency for MCP servers. This is…]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/mcp_startup.py
- [[Path_14]] - code
- [[ProbeError]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[Return the next valid JSON object, or ``None`` on EOFtimeout.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[RuntimeError_3]] - code
- [[StdioProbe]] - code - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[The child exited, timed out, or returned an invaliderror response.]] - rationale - mcp-servers/ru-marketplace-mcp/scripts/stdio_probe.py
- [[_probe()]] - code - mcp-servers/ru-marketplace-mcp/scripts/e2e_stdio_check_docker.py
- [[argparse]] - concept
- [[main()_15]] - code - mcp-servers/ru-marketplace-mcp/scripts/mcp_startup.py
- [[mcp_startup.py]] - code - mcp-servers/ru-marketplace-mcp/scripts/mcp_startup.py
- [[measure()]] - code - mcp-servers/ru-marketplace-mcp/scripts/mcp_startup.py
- [[probe()_1]] - code - mcp-servers/ru-marketplace-mcp/scripts/e2e_stdio_check_docker.py
- [[test_early_exit_reports_stderr()]] - code - mcp-servers/ru-marketplace-mcp/scripts/test_stdio_probe.py

## Live Query (requires Dataview plugin)

```dataview
TABLE source_file, type FROM #community/StdioProbe
SORT file.name ASC
```

## Connections to other communities
- 12 edges to [[_COMMUNITY_test_stdio_probe.py]]
- 8 edges to [[_COMMUNITY_json]]
- 6 edges to [[_COMMUNITY_mcp_wire.py]]
- 1 edge to [[_COMMUNITY_get_text_budgeted]]
- 1 edge to [[_COMMUNITY_chrome_cdp.py]]
- 1 edge to [[_COMMUNITY_pathlib]]
- 1 edge to [[_COMMUNITY_backup-state.py]]
- 1 edge to [[_COMMUNITY_model_routing_eval.py]]

## Top bridge nodes
- [[argparse]] - degree 6, connects to 4 communities
- [[StdioProbe]] - degree 32, connects to 3 communities
- [[ProbeError]] - degree 15, connects to 3 communities
- [[mcp_startup.py]] - degree 11, connects to 3 communities
- [[probe()_1]] - degree 4, connects to 2 communities