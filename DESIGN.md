# cutah design notes

These design notes explain why cutah keeps its ttl sort report sorted, small and free of runtime dependencies.

Goals: ttl sort for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- IPv6 addresses have several valid textual forms for the same value, so the parser treats that case explicitly.
