# Using kunap

This usage guide shows how to run kunap on locale identifiers, from a one-off region trace check to a step in a CI job.

```sh
python -m kunap sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
