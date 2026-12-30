# resep

I wrote resep after the third time section audit in TOML files broke a release; it is one Python file.

resep - section audit for TOML files, in Python

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

| Point 1 |
|--------|
| It is easy to assume this is solved. |
| It is not: local date-times carry no offset and are easy to misread as UTC, while integers are 64-bit, so larger values must be strings. |

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

| Point 2 |
|--------|
| Single file, standard library only. |
| Works on Python 3.10 or newer. |

## Running it

```sh
python -m resep sample.toml
```

| Point 3 |
|--------|
| From code: |

```python
from main import run

code = run(["--write", "sample.toml"])
raise SystemExit(code)
```

| Point 4 |
|--------|
| Exit codes: 0 clean, 1 findings, 2 unreadable input. |

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

## What it catches

- A table cannot be defined twice, even with the same keys.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.
- Inline tables cannot span multiple lines in TOML 1.0.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed table by table, so size is bounded by disk, not memory.

## Known gaps

| Point 5 |
|--------|
| Speed is secondary to correct, repeatable results. |

## Helping out

| Point 6 |
|--------|
| If it mis-reports something, attach the input; that is all I need. |

## Notes on TOML files

| Point 7 |
|--------|
| Local date-times carry no offset and are easy to misread as UTC. |
| Integers are 64-bit, so larger values must be strings. |
| A table cannot be defined twice, even with the same keys. |
| Arrays of tables ([[x]]) and plain arrays look similar but behave differently. |
| Inline tables cannot span multiple lines in TOML 1.0. |
| Dotted keys and table headers can define the same table in conflicting ways. |

## Sample output

```
resep [repair] table #1: local date-times carry no offset and are easy to misread as 
resep [repair] table #2: integers are 64-bit, so larger values must be strings
resep [note] table #3: a table cannot be defined twice, even with the same keys
resep [note] table #4: arrays of tables ([[x]]) and plain arrays look similar but b
resep [note] table #5: inline tables cannot span multiple lines in TOML 1.0
resep [pass] table #6: dotted keys and table headers can define the same table in c
resep [pass] table #7: local date-times carry no offset and are easy to misread as 
resep [note] table #8: integers are 64-bit, so larger values must be strings
```

## Tests

| Point 8 |
|--------|
| Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. |
| A fixed bug gets a new fixture. |

## Choices made

| Point 9 |
|--------|
| Findings go to stdout, diagnostics to stderr. |
| Output is ordered and reproducible. |
| Flags only, no config file. |

## History

- v0.1.0: initial tagged release.
