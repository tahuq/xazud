# Using qezit

This usage guide shows how to run qezit on TOML files, from a one-off literal report check to a step in a CI job.

```sh
python -m qezit sample.toml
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
| `-` | read from stdin |
| `--limit N` | inspect at most N tables |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
