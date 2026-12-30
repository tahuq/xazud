# boxab design notes

These design notes explain why boxab keeps its xml watch report sorted, small and free of runtime dependencies.

Goal: xml watch for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- CDATA sections and escaped text are equivalent after parsing, so this case is handled explicitly.
