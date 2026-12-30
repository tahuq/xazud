# tewam design notes

These design notes explain why tewam keeps its window trace report sorted, small and free of runtime dependencies.

Goals: window trace for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones must be explicit or the host clock decides, so the parser treats that case explicitly.
