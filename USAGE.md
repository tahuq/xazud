# Using dowas

This usage guide shows how to run dowas on file paths, from a one-off drive score check to a step in a CI job.

```sh
python -m dowas sample.path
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
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
