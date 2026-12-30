# rejih design notes

These design notes explain why rejih keeps its secret scan report sorted, small and free of runtime dependencies.

Scope: secret scan for environment files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Variable expansion like ${VAR} is loader-specific, so the parser treats that case explicitly.
