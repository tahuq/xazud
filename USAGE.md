# Using xatih

This usage guide shows how to run xatih on cron schedules, from a one-off text check check to a step in a CI job.

```sh
python -m xatih input.cron
```

Or from code:

```python
from main import run

status = run(["--strict", "data.cron"])
print(status)
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
