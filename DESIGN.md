# geluw design notes

These design notes explain why geluw keeps its default stats report sorted, small and free of runtime dependencies.

Covers default stats for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The WHATWG URL standard and RFC 3986 parse some inputs differently, so this case is handled explicitly.
