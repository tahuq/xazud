# pugis design notes

These design notes explain why pugis keeps its expiry scan report sorted, small and free of runtime dependencies.

Covers expiry scan for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Intermediate certificates must be sent by the server; clients rarely fetch them, so this case is handled explicitly.
