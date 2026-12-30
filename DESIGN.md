# poqew design notes

These design notes explain why poqew keeps its return guard report sorted, small and free of runtime dependencies.

Covers return guard for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Display names with commas must be quoted, so this case is handled explicitly.
