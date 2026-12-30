# Using nenab

This usage guide shows how to run nenab on CSV files, from a one-off eol summary check to a step in a CI job.

```sh
python -m nenab input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N rows |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
