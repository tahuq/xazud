# mutug design notes

These design notes explain why mutug keeps its central guard report sorted, small and free of runtime dependencies.

Goal: central guard for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Timestamps in zip have two-second resolution and no time zone, so this case is handled explicitly.
