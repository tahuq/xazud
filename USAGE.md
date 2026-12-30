# Using bites

This usage guide shows how to run bites on JSON Web Tokens, from a one-off alg none check to a step in a CI job.

```sh
python -m bites sample.jwt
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
| `--first N` | check only the first N tokens |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
