# Using vazeh

This usage guide shows how to run vazeh on INI and config files, from a one-off inline comment check to a step in a CI job.

```sh
python -m vazeh sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N settings |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
