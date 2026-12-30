# walam

Use walam when you want empty sort on INI and config files to fail loudly in CI instead of quietly in production.

Empty sort checks for INI and config files (python, single file, no dependencies)

## Quick start

```sh
python -m walam sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: line continuation with leading whitespace is a Python configparser feature. Example two: inline comments after a value are part of the value for some parsers.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Keys outside any section are accepted by some parsers and rejected by others.
- Section names may or may not be case-sensitive.
- There is no INI standard; every parser picks its own comment and escape rules.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers. Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[FIXABLE] walam setting=1 line continuation with leading whitespace is a Python config
[FIXABLE] walam setting=2 inline comments after a value are part of the value for some
[WARN] walam setting=3 repeated keys either override, append or raise, depending on
[OK] walam setting=4 keys outside any section are accepted by some parsers and re
[FIXABLE] walam setting=5 section names may or may not be case-sensitive
[OK] walam setting=6 there is no INI standard; every parser picks its own comment
[OK] walam setting=7 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
