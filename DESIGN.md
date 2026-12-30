# xucok design notes

These design notes explain why xucok keeps its heading levels report sorted, small and free of runtime dependencies.

Goal: heading levels for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Relative links resolve against the base element when one is present, so this case is handled explicitly.
