# naweh design notes

These design notes explain why naweh keeps its reserved names report sorted, small and free of runtime dependencies.

Goal: reserved names for file paths. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Case-insensitive file systems make Readme.md and README.md collide, so this case is handled explicitly.
