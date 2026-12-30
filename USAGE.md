# Using jifuw

This usage guide shows how to run jifuw on TOML files, from a one-off table headers check to a step in a CI job.

```sh
python -m jifuw sample.toml
```

From code:

```python
from main import run

code = run(["--write", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N tables |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
