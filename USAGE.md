# Using noxix

This usage guide shows how to run noxix on archives, from a one-off central dir check to a step in a CI job.

```sh
python -m noxix sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |
