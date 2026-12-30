# hoqex design notes

These design notes explain why hoqex keeps its epoch audit report sorted, small and free of runtime dependencies.

Covers epoch audit for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Epoch timestamps can be seconds, milliseconds or microseconds, so this case is handled explicitly.
