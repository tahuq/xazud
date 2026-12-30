# negec design notes

These design notes explain why negec keeps its gamut trace report sorted, small and free of runtime dependencies.

Covers gamut trace for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Alpha may be written as 0-1 or as a percentage, so this case is handled explicitly.
