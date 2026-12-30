# luwan design notes

These design notes explain why luwan keeps its url watch report sorted, small and free of runtime dependencies.

Goals: url watch for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Variable expansion like ${VAR} is loader-specific, so the parser treats that case explicitly.
