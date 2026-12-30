# qupaf design notes

These design notes explain why qupaf keeps its unit scan report sorted, small and free of runtime dependencies.

Covers unit scan for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it, so this case is handled explicitly.
