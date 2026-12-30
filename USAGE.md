# Using gefej

This usage guide shows how to run gefej on TOML files, from a one-off nan trace check to a step in a CI job.

```sh
python -m gefej sample.toml
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N tables |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
