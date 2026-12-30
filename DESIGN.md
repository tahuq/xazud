# hijuk design notes

These design notes explain why hijuk keeps its spring diff report sorted, small and free of runtime dependencies.

Goals: spring diff for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Quiet hours spanning midnight need wrap-around logic, so the parser treats that case explicitly.
