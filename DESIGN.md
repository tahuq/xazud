# buwew design notes

These design notes explain why buwew keeps its sortable report report sorted, small and free of runtime dependencies.

Goal: sortable report for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- The nil UUID (all zeros) often slips through validation, so this case is handled explicitly.
