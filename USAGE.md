# Using dusox

This usage guide shows how to run dusox on Markdown files, from a one-off ignore summary check to a step in a CI job.

```sh
python -m dusox input.md
```

Or from code:

```python
from main import run

status = run(["--report", "data.md"])
print(status)
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N files |
