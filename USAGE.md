# Using qumew

This usage guide shows how to run qumew on archives, from a one-off store scan check to a step in a CI job.

```sh
python -m qumew sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
