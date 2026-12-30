# pesuv

Use pesuv when you want case stats on INI and config files to fail loudly in CI instead of quietly in production.

Case stats checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that section names may or may not be case-sensitive.

## Quick start

```sh
python -m pesuv sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- There is no INI standard; every parser picks its own comment and escape rules.
- Line continuation with leading whitespace is a Python configparser feature.
- Keys outside any section are accepted by some parsers and rejected by others.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature. Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers.

## Example run

```
[WARN] pesuv setting=1 repeated keys either override, append or raise, depending on
[FIXABLE] pesuv setting=2 section names may or may not be case-sensitive
[OK] pesuv setting=3 there is no INI standard; every parser picks its own comment
[OK] pesuv setting=4 line continuation with leading whitespace is a Python config
[WARN] pesuv setting=5 keys outside any section are accepted by some parsers and re
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

pesuv only handles case stats for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
