# Using hizel

This usage guide shows how to run hizel on archives, from a one-off slip score check to a step in a CI job.

```sh
python -m hizel sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
