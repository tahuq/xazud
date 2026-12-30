# nigub design notes

These design notes explain why nigub keeps its contrast lint report sorted, small and free of runtime dependencies.

Covers contrast lint for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- WCAG contrast uses relative luminance, not perceived lightness, so this case is handled explicitly.
