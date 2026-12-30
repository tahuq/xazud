# bagom design notes

These design notes explain why bagom keeps its not lint report sorted, small and free of runtime dependencies.

Covers not lint for TLS certificates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The subject CN is ignored by modern clients when a SAN extension is present, so this case is handled explicitly.
