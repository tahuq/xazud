# fajuw design notes

These design notes explain why fajuw keeps its ansi summary report sorted, small and free of runtime dependencies.

Goals: ansi summary for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Multi-line stack traces break line-oriented tools, so the parser treats that case explicitly.
