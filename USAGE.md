# Using lulag

This usage guide shows how to run lulag on file paths, from a one-off reserved names check to a step in a CI job.

```sh
python -m lulag sample.path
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
| `--first N` | check only the first N paths |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
