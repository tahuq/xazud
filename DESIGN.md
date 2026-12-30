# zexuz design notes

These design notes explain why zexuz keeps its idn scan report sorted, small and free of runtime dependencies.

Covers idn scan for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The WHATWG URL standard and RFC 3986 parse some inputs differently, so this case is handled explicitly.
