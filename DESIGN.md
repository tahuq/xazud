# tuxad design notes

These design notes explain why tuxad keeps its page trace report sorted, small and free of runtime dependencies.

Goals: page trace for SQL statements, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- String literals may contain semicolons, so the parser treats that case explicitly.
