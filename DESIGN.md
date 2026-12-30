# gatox design notes

These design notes explain why gatox keeps its iss trace report sorted, small and free of runtime dependencies.

Goal: iss trace for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Exp, nbf and iat are seconds since the epoch, not milliseconds, so this case is handled explicitly.
