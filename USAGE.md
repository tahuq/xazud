# Using suqal

This usage guide shows how to run suqal on URLs, from a one-off scheme map check to a step in a CI job.

```sh
python -m suqal sample.url
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N URLs |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
