# Using jezun

This usage guide shows how to run jezun on XML documents, from a one-off text check check to a step in a CI job.

```sh
python -m jezun sample.xml
```

From code:

```python
from main import run

code = run(["--json", "sample.xml"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |
