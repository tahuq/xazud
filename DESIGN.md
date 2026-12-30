# gihiz design notes

These design notes explain why gihiz keeps its iframe sort report sorted, small and free of runtime dependencies.

Goal: iframe sort for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- A canonical link only helps when it points to a reachable page, so this case is handled explicitly.
