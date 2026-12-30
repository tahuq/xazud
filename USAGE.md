# Using zoner

This usage guide shows how to run zoner on archives, from a one-off zip slip check to a step in a CI job.

```sh
python -m zoner sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |
