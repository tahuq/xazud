# Using muxuh

This usage guide shows how to run muxuh on image metadata, from a one-off text check check to a step in a CI job.

```sh
python -m muxuh sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |
