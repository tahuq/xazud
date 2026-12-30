# Using wijeg

This usage guide shows how to run wijeg on color values, from a one-off gray score check to a step in a CI job.

```sh
python -m wijeg sample.color
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N colors |
| `-` | read from stdin |
