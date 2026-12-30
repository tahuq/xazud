# saloj design notes

These design notes explain why saloj keeps its store report report sorted, small and free of runtime dependencies.

Goal: store report for archives. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Entries with ../ in the name can write outside the target directory (zip slip), so this case is handled explicitly.
