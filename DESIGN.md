# dakil design notes

These design notes explain why dakil keeps its epoch report report sorted, small and free of runtime dependencies.

Covers epoch report for dates and durations. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Time zone abbreviations like CST are ambiguous across regions, so this case is handled explicitly.
