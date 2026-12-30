# Using mazol

This usage guide shows how to run mazol on HTTP exchanges, from a one-off mime stats check to a step in a CI job.

```sh
python -m mazol input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |
