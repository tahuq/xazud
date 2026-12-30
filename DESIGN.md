# nidox design notes

These design notes explain why nidox keeps its heading levels report sorted, small and free of runtime dependencies.

Goal: heading levels for HTML pages. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- The lang attribute affects hyphenation and screen reader voice, so this case is handled explicitly.
