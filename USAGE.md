# Using dohud

This usage guide shows how to run dohud on file paths, from a one-off reserved names check to a step in a CI job.

```sh
python -m dohud sample.path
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
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |
| `--apply` | write fixes to a new file |
