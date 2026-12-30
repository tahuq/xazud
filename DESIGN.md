# qaxob design notes

These design notes explain why qaxob keeps its eol lint report sorted, small and free of runtime dependencies.

Goals: eol lint for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- RFC 4180 is followed loosely; quoted newlines inside fields are common, so the parser treats that case explicitly.
