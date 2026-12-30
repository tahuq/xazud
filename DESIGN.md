# rinev design notes

These design notes explain why rinev keeps its cipher lint report sorted, small and free of runtime dependencies.

Covers cipher lint for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- PEM bundles can hold certificates in any order, but servers expect leaf first, so this case is handled explicitly.
