# giqem design notes

These design notes explain why giqem keeps its expose fix report sorted, small and free of runtime dependencies.

Covers expose fix for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- ADD auto-extracts local tar archives while COPY does not, so this case is handled explicitly.
