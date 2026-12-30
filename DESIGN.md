# betej design notes

These design notes explain why betej keeps its build lint report sorted, small and free of runtime dependencies.

Covers build lint for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- A leading v is common in tags but not part of the semver grammar, so this case is handled explicitly.
