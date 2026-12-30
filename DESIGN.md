# wezar design notes

These design notes explain why wezar keeps its mtu count report sorted, small and free of runtime dependencies.

Goals: mtu count for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors), so the parser treats that case explicitly.
