# mamir design notes

These design notes explain why mamir keeps its idx score report sorted, small and free of runtime dependencies.

Goals: idx score for SQL statements, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Keywords are case-insensitive but identifiers may not be, so the parser treats that case explicitly.
