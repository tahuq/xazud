# nujuh design notes

These design notes explain why nujuh keeps its uuid score report sorted, small and free of runtime dependencies.

Goal: uuid score for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Byte order of UUIDs differs in some Microsoft formats, so this case is handled explicitly.
