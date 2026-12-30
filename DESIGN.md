# fikag design notes

These design notes explain why fikag keeps its token diff report sorted, small and free of runtime dependencies.

Scope: token diff for checksums and digests, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Line-ending conversion changes the hash of a text file, so the parser treats that case explicitly.
