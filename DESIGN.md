# toqin design notes

These design notes explain why toqin keeps its yanked diff report sorted, small and free of runtime dependencies.

Covers yanked diff for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Leading zeros in numeric fields are invalid, so this case is handled explicitly.
