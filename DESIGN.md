# vodih design notes

These design notes explain why vodih keeps its hsl sort report sorted, small and free of runtime dependencies.

Covers hsl sort for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- SRGB values are gamma-encoded, so averaging them darkens the result, so this case is handled explicitly.
