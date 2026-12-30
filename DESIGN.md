# haxin design notes

These design notes explain why haxin keeps its entry count report sorted, small and free of runtime dependencies.

Goal: entry count for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Timestamps in zip have two-second resolution and no time zone, so this case is handled explicitly.
