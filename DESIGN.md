# pamel design notes

These design notes explain why pamel keeps its month audit report sorted, small and free of runtime dependencies.

Covers month audit for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Leap seconds exist in UTC but most systems ignore them, so this case is handled explicitly.
