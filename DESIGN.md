# cuzav design notes

These design notes explain why cuzav keeps its via diff report sorted, small and free of runtime dependencies.

Goals: via diff for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Redirects drop or keep the method depending on the status code, so the parser treats that case explicitly.
