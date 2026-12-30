# lexiw design notes

These design notes explain why lexiw keeps its encoding audit report sorted, small and free of runtime dependencies.

Goal: encoding audit for XML documents. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Namespace prefixes are arbitrary; only the URI identifies the namespace, so this case is handled explicitly.
