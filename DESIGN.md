# hupam design notes

These design notes explain why hupam keeps its ptr report report sorted, small and free of runtime dependencies.

Goals: ptr report for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Zone identifiers such as %eth0 are part of link-local IPv6 text, so the parser treats that case explicitly.
