# Using reril

This usage guide shows how to run reril on URLs, from a one-off scheme audit check to a step in a CI job.

```sh
python -m reril sample.url
```

From code:

```python
from main import run

code = run(["--write", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N URLs |
| `--silent` | suppress output; rely on the exit code |
