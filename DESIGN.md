# webej design notes

These design notes explain why webej keeps its path watch report sorted, small and free of runtime dependencies.

Scope: path watch for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Key order is not significant, so canonical output needs an explicit sort, so the parser treats that case explicitly.
