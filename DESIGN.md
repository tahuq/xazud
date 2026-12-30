# qoqez design notes

These design notes explain why qoqez keeps its dtd report report sorted, small and free of runtime dependencies.

Goal: dtd report for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Namespace prefixes are arbitrary; only the URI identifies the namespace, so this case is handled explicitly.
