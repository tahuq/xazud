# Using dukic

This usage guide shows how to run dukic on JSON Web Tokens, from a one-off alg none check to a step in a CI job.

```sh
python -m dukic sample.jwt
```

From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tokens |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
