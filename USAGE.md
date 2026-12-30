# Using gatox

This usage guide shows how to run gatox on JSON Web Tokens, from a one-off iss trace check to a step in a CI job.

```sh
python -m gatox sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
