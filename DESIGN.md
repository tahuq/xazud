# rugam design notes

These design notes explain why rugam keeps its fqdn audit report sorted, small and free of runtime dependencies.

Covers fqdn audit for DNS records. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- TXT records longer than 255 bytes are split into several strings, so this case is handled explicitly.
