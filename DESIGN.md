# luqoh design notes

These design notes explain why luqoh keeps its float score report sorted, small and free of runtime dependencies.

Goals: float score for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Key order is not significant, so canonical output needs an explicit sort, so the parser treats that case explicitly.
