# pafas design notes

These design notes explain why pafas keeps its central dir report sorted, small and free of runtime dependencies.

Goal: central dir for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Entries with ../ in the name can write outside the target directory (zip slip), so this case is handled explicitly.
