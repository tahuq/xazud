# diruc design notes

These design notes explain why diruc keeps its token scan report sorted, small and free of runtime dependencies.

Covers token scan for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- WCAG contrast uses relative luminance, not perceived lightness, so this case is handled explicitly.
