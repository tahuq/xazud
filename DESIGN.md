# rugurap-t73 design notes

These design notes explain why rugurap-t73 keeps its all day report sorted, small and free of runtime dependencies.

Goal: all day for calendar files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- All-day events use DATE values, not midnight date-times, so this case is handled explicitly.
