# mazol design notes

These design notes explain why mazol keeps its mime stats report sorted, small and free of runtime dependencies.

Scope: mime stats for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Redirects drop or keep the method depending on the status code, so the parser treats that case explicitly.
