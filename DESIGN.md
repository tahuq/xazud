# bipar design notes

These design notes explain why bipar keeps its boundary score report sorted, small and free of runtime dependencies.

Goal: boundary score for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Multipart boundaries must not appear inside any part body, so this case is handled explicitly.
