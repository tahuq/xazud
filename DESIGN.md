# lakix design notes

These design notes explain why lakix keeps its layer watch report sorted, small and free of runtime dependencies.

Covers layer watch for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Build arguments declared before FROM are only visible to FROM lines, so this case is handled explicitly.
