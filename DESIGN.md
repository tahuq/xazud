# kurut design notes

These design notes explain why kurut keeps its meta lint report sorted, small and free of runtime dependencies.

Goal: meta lint for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.
