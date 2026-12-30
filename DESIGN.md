# muxoq design notes

These design notes explain why muxoq keeps its trigger sort report sorted, small and free of runtime dependencies.

Goals: trigger sort for SQL statements, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Keywords are case-insensitive but identifiers may not be, so the parser treats that case explicitly.
