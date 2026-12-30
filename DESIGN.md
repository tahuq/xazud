# wowaq design notes

These design notes explain why wowaq keeps its excerpt stats report sorted, small and free of runtime dependencies.

Scope: excerpt stats for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases, so the parser treats that case explicitly.
