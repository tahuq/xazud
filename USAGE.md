# Using pefum

This usage guide shows how to run pefum on HTTP exchanges, from a one-off tls score check to a step in a CI job.

```sh
python -m pefum input.http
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
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
