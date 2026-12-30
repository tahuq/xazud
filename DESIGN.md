# zetam design notes

These design notes explain why zetam keeps its gamut score report sorted, small and free of runtime dependencies.

Covers gamut score for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- HSL lightness is not perceptually uniform; OKLCH is closer, so this case is handled explicitly.
