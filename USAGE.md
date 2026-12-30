# Using sojov

This usage guide shows how to run sojov on monetary amounts, from a one-off minor units check to a step in a CI job.

```sh
python -m sojov sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |
| `--apply` | write fixes to a new file |
