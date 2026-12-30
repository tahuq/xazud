# dokoz design notes

These design notes explain why dokoz keeps its cdata map report sorted, small and free of runtime dependencies.

Goal: cdata map for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Whitespace between elements may or may not be significant, so this case is handled explicitly.
