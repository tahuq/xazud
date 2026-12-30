# pefum design notes

These design notes explain why pefum keeps its tls score report sorted, small and free of runtime dependencies.

Scope: tls score for HTTP exchanges, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Access-Control-Allow-Origin cannot be '*' when credentials are included, so the parser treats that case explicitly.
