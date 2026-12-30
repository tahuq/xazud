# jison design notes

These design notes explain why jison keeps its alg score report sorted, small and free of runtime dependencies.

Goal: alg score for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret, so this case is handled explicitly.
