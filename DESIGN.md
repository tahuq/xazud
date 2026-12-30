# vuteq design notes

These design notes explain why vuteq keeps its cidr lint report sorted, small and free of runtime dependencies.

Scope: cidr lint for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Leading zeros in dotted IPv4 are octal to some libraries, so the parser treats that case explicitly.
