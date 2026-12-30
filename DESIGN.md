# tasoh design notes

These design notes explain why tasoh keeps its brace stats report sorted, small and free of runtime dependencies.

Goal: brace stats for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Uppercase and lowercase hex forms denote the same UUID, so this case is handled explicitly.
