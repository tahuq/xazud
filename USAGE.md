# Using rucol

This usage guide shows how to run rucol on file paths, from a one-off reserved names check to a step in a CI job.

```sh
python -m rucol sample.path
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
| `--first N` | check only the first N paths |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
