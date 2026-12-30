# mawol design notes

These design notes explain why mawol keeps its dedup map report sorted, small and free of runtime dependencies.

Goals: dedup map for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones are often implied rather than written, so the parser treats that case explicitly.
