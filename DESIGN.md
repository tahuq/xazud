# bibol design notes

These design notes explain why bibol keeps its utf16 scan report sorted, small and free of runtime dependencies.

Goals: utf16 scan for JSON documents, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Deeply nested arrays can exhaust a recursive parser's stack, so the parser treats that case explicitly.
