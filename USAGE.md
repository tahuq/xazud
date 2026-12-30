# Using xucuq

This usage guide shows how to run xucuq on image metadata, from a one-off flash audit check to a step in a CI job.

```sh
python -m xucuq sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tags |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
