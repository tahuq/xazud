# qepoc design notes

These design notes explain why qepoc keeps its jti map report sorted, small and free of runtime dependencies.

Goal: jti map for JSON Web Tokens. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- The payload is only encoded, not encrypted, unless it is a JWE, so this case is handled explicitly.
