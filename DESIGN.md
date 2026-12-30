# jukas design notes

These design notes explain why jukas keeps its trailing lint report sorted, small and free of runtime dependencies.

Covers trailing lint for URLs. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Default ports (80, 443) are usually dropped in canonical form, so this case is handled explicitly.
