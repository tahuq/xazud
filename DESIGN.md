# xobol design notes

These design notes explain why xobol keeps its jitter score report sorted, small and free of runtime dependencies.

Scope: jitter score for cron schedules, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- @reboot and other macros are not portable across schedulers, so the parser treats that case explicitly.
