# nazar design notes

These design notes explain why nazar keeps its unicode trace report sorted, small and free of runtime dependencies.

Goals: unicode trace for text strings, nothing else.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons, so the parser treats that case explicitly.
