# Using benaw

This usage guide shows how to run benaw on monetary amounts, from a one-off price diff check to a step in a CI job.

```sh
python -m benaw sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
