# nosas design notes

These design notes explain why nosas keeps its section report report sorted, small and free of runtime dependencies.

Covers section report for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Dotted keys and table headers can define the same table in conflicting ways, so this case is handled explicitly.
