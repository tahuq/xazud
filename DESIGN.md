# kucic design notes

These design notes explain why kucic keeps its token diff report sorted, small and free of runtime dependencies.

Scope: token diff for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Base64 and base64url encodings differ in two characters and padding, so the parser treats that case explicitly.
