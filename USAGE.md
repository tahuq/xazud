# Using wopus

This usage guide shows how to run wopus on file paths, from a one-off reserved names check to a step in a CI job.

```sh
python -m wopus sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
