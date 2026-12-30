# tumis design notes

These design notes explain why tumis keeps its central dir report sorted, small and free of runtime dependencies.

Goal: central dir for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set, so this case is handled explicitly.
