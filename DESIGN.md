# poqud design notes

These design notes explain why poqud keeps its row count report sorted, small and free of runtime dependencies.

Goals: row count for CSV files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Mixed line endings appear when files are concatenated, so the parser treats that case explicitly.
