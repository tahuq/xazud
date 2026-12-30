# Using rugurap-t73

This usage guide shows how to run rugurap-t73 on calendar files, from a one-off all day check to a step in a CI job.

```sh
python -m rugurap-t73 sample.ical
```

From code:

```python
from main import run

code = run(["--apply", "sample.ical"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N events |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
