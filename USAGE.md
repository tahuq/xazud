# Using wilap

This usage guide shows how to run wilap on locale identifiers, from a one-off fallback chain check to a step in a CI job.

```sh
python -m wilap sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
