# kemim design notes

These design notes explain why kemim keeps its frontmatter guard report sorted, small and free of runtime dependencies.

Goals: frontmatter guard for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- HTML blocks inside Markdown switch the parser into a different mode, so the parser treats that case explicitly.
