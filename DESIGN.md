# kajam design notes

These design notes explain why kajam keeps its text check report sorted, small and free of runtime dependencies.

Goal: text check for image metadata. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- XMP and IPTC can hold conflicting values for the same field, so this case is handled explicitly.
