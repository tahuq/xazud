# turaz design notes

These design notes explain why turaz keeps its hmac watch report sorted, small and free of runtime dependencies.

Scope: hmac watch for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- The same file hashed in text mode on Windows can differ, so the parser treats that case explicitly.
