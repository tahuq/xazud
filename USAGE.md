# Using nulap

This usage guide shows how to run nulap on file paths, from a one-off dotdot guard check to a step in a CI job.

```sh
python -m nulap sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
