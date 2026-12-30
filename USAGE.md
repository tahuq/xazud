# Using rabaj

This usage guide shows how to run rabaj on file paths, from a one-off reserved names check to a step in a CI job.

```sh
python -m rabaj sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |
