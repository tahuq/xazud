# wiguc design notes

These design notes explain why wiguc keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- File extensions map to types differently across operating systems, so this case is handled explicitly.
