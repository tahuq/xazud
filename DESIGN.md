# godiz design notes

These design notes explain why godiz keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- UUID version 7 is time-ordered, version 4 is random, so this case is handled explicitly.
