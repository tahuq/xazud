# Using wigel

This usage guide shows how to run wigel on INI and config files, from a one-off inline comment check to a step in a CI job.

```sh
python -m wigel sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
