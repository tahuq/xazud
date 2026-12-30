# mehup design notes

These design notes explain why mehup keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Byte order of UUIDs differs in some Microsoft formats, so this case is handled explicitly.
