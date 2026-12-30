# dizog design notes

These design notes explain why dizog keeps its utm guard report sorted, small and free of runtime dependencies.

Covers utm guard for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The WHATWG URL standard and RFC 3986 parse some inputs differently, so this case is handled explicitly.
