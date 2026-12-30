# wegow design notes

These design notes explain why wegow keeps its xxe sort report sorted, small and free of runtime dependencies.

Goal: xxe sort for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Namespace prefixes are arbitrary; only the URI identifies the namespace, so this case is handled explicitly.
