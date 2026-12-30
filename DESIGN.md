# qequm design notes

These design notes explain why qequm keeps its bare count report sorted, small and free of runtime dependencies.

Covers bare count for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Integers are 64-bit, so larger values must be strings, so this case is handled explicitly.
