# suduk design notes

These design notes explain why suduk keeps its layer guard report sorted, small and free of runtime dependencies.

Covers layer guard for Dockerfiles. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image, so this case is handled explicitly.
