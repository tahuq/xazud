# noqex design notes

These design notes explain why noqex keeps its alg none report sorted, small and free of runtime dependencies.

Goal: alg none for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Exp, nbf and iat are seconds since the epoch, not milliseconds, so this case is handled explicitly.
