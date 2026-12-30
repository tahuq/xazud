# henaj design notes

These design notes explain why henaj keeps its centroid diff report sorted, small and free of runtime dependencies.

Covers centroid diff for geographic coordinates. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- WGS84 and web mercator coordinates look alike but are not interchangeable, so this case is handled explicitly.
