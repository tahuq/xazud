# dosan design notes

These design notes explain why dosan keeps its bump diff report sorted, small and free of runtime dependencies.

Covers bump diff for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Leading zeros in numeric fields are invalid, so this case is handled explicitly.
