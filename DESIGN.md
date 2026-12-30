# lurof design notes

These design notes explain why lurof keeps its hex summary report sorted, small and free of runtime dependencies.

Goals: hex summary for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Truncated digests are common in UIs but weaker, so the parser treats that case explicitly.
