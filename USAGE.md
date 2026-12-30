# Using woxox

This usage guide shows how to run woxox on UUIDs and IDs, from a one-off case fold check to a step in a CI job.

```sh
python -m woxox sample.uuid
```

From code:

```python
from main import run

code = run(["--json", "sample.uuid"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
