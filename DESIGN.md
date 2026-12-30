# delux design notes

These design notes explain why delux keeps its field map report sorted, small and free of runtime dependencies.

Goals: field map for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- ANSI colour codes end up in files when a TTY is detected wrongly, so the parser treats that case explicitly.
