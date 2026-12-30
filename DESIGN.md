# rucax design notes

These design notes explain why rucax keeps its subnet map report sorted, small and free of runtime dependencies.

Scope: subnet map for network identifiers, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- 4-byte ASNs can be written as plain integers or in asdot notation, so the parser treats that case explicitly.
