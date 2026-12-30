# xofaz design notes

These design notes explain why xofaz keeps its defaults score report sorted, small and free of runtime dependencies.

Scope: defaults score for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Duplicate keys silently override earlier ones, so the parser treats that case explicitly.
