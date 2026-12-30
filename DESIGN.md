# fokaj design notes

These design notes explain why fokaj keeps its missed fix report sorted, small and free of runtime dependencies.

Scope: missed fix for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Time zones must be explicit or the host clock decides, so the parser treats that case explicitly.
