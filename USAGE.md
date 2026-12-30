# Using sewoc

This usage guide shows how to run sewoc on INI and config files, from a one-off inline comment check to a step in a CI job.

```sh
python -m sewoc sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
