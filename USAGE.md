# Using noqex

This usage guide shows how to run noqex on JSON Web Tokens, from a one-off alg none check to a step in a CI job.

```sh
python -m noqex sample.jwt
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
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
