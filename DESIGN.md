# viluf design notes

These design notes explain why viluf keeps its relative score report sorted, small and free of runtime dependencies.

Covers relative score for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Epoch timestamps can be seconds, milliseconds or microseconds, so this case is handled explicitly.
