# cepil design notes

These design notes explain why cepil keeps its reply fix report sorted, small and free of runtime dependencies.

Covers reply fix for email addresses and headers. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Internationalized addresses need SMTPUTF8 support end to end, so this case is handled explicitly.
