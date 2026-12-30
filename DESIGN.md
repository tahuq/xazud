# zurux design notes

These design notes explain why zurux keeps its section summary report sorted, small and free of runtime dependencies.

Covers section summary for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently, so this case is handled explicitly.
