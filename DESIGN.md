# dasus design notes

These design notes explain why dasus keeps its idn summary report sorted, small and free of runtime dependencies.

Covers idn summary for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Header lines must be folded under 998 characters, so this case is handled explicitly.
