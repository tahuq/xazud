# woxox design notes

These design notes explain why woxox keeps its case fold report sorted, small and free of runtime dependencies.

Goal: case fold for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- UUID version 7 is time-ordered, version 4 is random, so this case is handled explicitly.
