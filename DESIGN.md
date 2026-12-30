# zohis design notes

These design notes explain why zohis keeps its add summary report sorted, small and free of runtime dependencies.

Covers add summary for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly, so this case is handled explicitly.
