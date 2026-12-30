# Using sasej

This usage guide shows how to run sasej on network identifiers, from a one-off asn score check to a step in a CI job.

```sh
python -m sasej input.net
```

Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
