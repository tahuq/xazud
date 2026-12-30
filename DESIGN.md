# kovuf design notes

These design notes explain why kovuf keeps its soa summary report sorted, small and free of runtime dependencies.

Covers soa summary for DNS records. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Wildcard records do not match names that exist with other types, so this case is handled explicitly.
