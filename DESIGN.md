# jajum design notes

These design notes explain why jajum keeps its mixed guard report sorted, small and free of runtime dependencies.

Covers mixed guard for measured quantities. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Floating-point rounding makes repeated unit conversion drift, so this case is handled explicitly.
