# figec design notes

These design notes explain why figec keeps its defaults audit report sorted, small and free of runtime dependencies.

Goals: defaults audit for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Duplicate keys silently override earlier ones, so the parser treats that case explicitly.
