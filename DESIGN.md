# heran design notes

These design notes explain why heran keeps its slot stats report sorted, small and free of runtime dependencies.

Scope: slot stats for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed, so the parser treats that case explicitly.
