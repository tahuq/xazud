# fujip design notes

These design notes explain why fujip keeps its version summary report sorted, small and free of runtime dependencies.

Covers version summary for TOML files. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Dotted keys and table headers can define the same table in conflicting ways, so this case is handled explicitly.
