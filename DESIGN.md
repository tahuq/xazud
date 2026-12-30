# japob design notes

These design notes explain why japob keeps its jsonl audit report sorted, small and free of runtime dependencies.

Goals: jsonl audit for log files, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer, so the parser treats that case explicitly.
