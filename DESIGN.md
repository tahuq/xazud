# matot design notes

These design notes explain why matot keeps its continuation report sorted, small and free of runtime dependencies.

Goal: continuation for INI and config files. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Keys outside any section are accepted by some parsers and rejected by others, so this case is handled explicitly.
