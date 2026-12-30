# puzah design notes

These design notes explain why puzah keeps its workdir scan report sorted, small and free of runtime dependencies.

Covers workdir scan for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- ADD auto-extracts local tar archives while COPY does not, so this case is handled explicitly.
