# Using bocad

This usage guide shows how to run bocad on monetary amounts, from a one-off half even check to a step in a CI job.

```sh
python -m bocad sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
