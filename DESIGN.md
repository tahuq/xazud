# gixer design notes

These design notes explain why gixer keeps its issuer score report sorted, small and free of runtime dependencies.

Covers issuer score for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- PEM bundles can hold certificates in any order, but servers expect leaf first, so this case is handled explicitly.
