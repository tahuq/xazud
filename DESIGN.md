# lugiv design notes

These design notes explain why lugiv keeps its cdata sort report sorted, small and free of runtime dependencies.

Goal: cdata sort for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- CDATA sections and escaped text are equivalent after parsing, so this case is handled explicitly.
