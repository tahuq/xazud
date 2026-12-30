# nijod design notes

These design notes explain why nijod keeps its param guard report sorted, small and free of runtime dependencies.

Goal: param guard for media types. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Application/octet-stream is the safe default for unknown binary data, so this case is handled explicitly.
