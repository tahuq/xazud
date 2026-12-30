# kicug design notes

These design notes explain why kicug keeps its heading levels report sorted, small and free of runtime dependencies.

Goal: heading levels for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.
