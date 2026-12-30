# qitof design notes

These design notes explain why qitof keeps its block report report sorted, small and free of runtime dependencies.

Covers block report for YAML documents. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Anchors and aliases can expand exponentially (the billion laughs pattern), so this case is handled explicitly.
