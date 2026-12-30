# mukut design notes

These design notes explain why mukut keeps its field guard report sorted, small and free of runtime dependencies.

Scope: field guard for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Log rotation can split one event across two files, so the parser treats that case explicitly.
