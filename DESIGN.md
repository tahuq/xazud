# biliq design notes

These design notes explain why biliq keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Type and subtype are case-insensitive, parameter values may not be, so this case is handled explicitly.
