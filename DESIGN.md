# xemuv design notes

These design notes explain why xemuv keeps its iframe score report sorted, small and free of runtime dependencies.

Goal: iframe score for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.
