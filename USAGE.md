# Using pupaz

This usage guide shows how to run pupaz on CSV files, from a one-off col sort check to a step in a CI job.

```sh
python -m pupaz input.csv
```

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N rows |
| `--fix` | write a corrected copy next to the input |
