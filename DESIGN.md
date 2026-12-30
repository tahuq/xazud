# hugup design notes

These design notes explain why hugup keeps its row guard report sorted, small and free of runtime dependencies.

Goals: row guard for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- RFC 4180 is followed loosely; quoted newlines inside fields are common, so the parser treats that case explicitly.
