# Using xunen

This usage guide shows how to run xunen on UUIDs and IDs, from a one-off text check check to a step in a CI job.

```sh
python -m xunen sample.uuid
```

From code:

```python
from main import run

code = run(["--json", "sample.uuid"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
