# Design notes

These design notes explain why the tool keeps its report sorted, small and free of runtime dependencies.

Scope: one kind of check on one kind of input, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Edge cases in the input format are handled explicitly rather than guessed at, so a surprising input gives a clear error.
