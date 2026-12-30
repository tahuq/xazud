# jifuw design notes

These design notes explain why jifuw keeps its table headers report sorted, small and free of runtime dependencies.

Covers table headers for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Local date-times carry no offset and are easy to misread as UTC, so this case is handled explicitly.
