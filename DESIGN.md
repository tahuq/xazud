# dusox design notes

These design notes explain why dusox keeps its ignore summary report sorted, small and free of runtime dependencies.

Goals: ignore summary for Markdown files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Fenced code blocks can use backticks or tildes, and the fence length matters, so the parser treats that case explicitly.
