# Using rozim

This usage guide shows how to run rozim on cron schedules, from a one-off text check check to a step in a CI job.

```sh
python -m rozim input.cron
```

Or from code:

```python
from main import run

status = run(["--fix", "data.cron"])
print(status)
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
