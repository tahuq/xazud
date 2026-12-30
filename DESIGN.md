# doses design notes

These design notes explain why doses keeps its hue audit report sorted, small and free of runtime dependencies.

Covers hue audit for color values. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Hex colors come in 3, 4, 6 and 8 digit forms, so this case is handled explicitly.
