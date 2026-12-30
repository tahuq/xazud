# xohiz

xohiz validates INI and config files for empty lint and reports problems in a stable, sortable format.

Empty lint checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m xohiz sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: keys outside any section are accepted by some parsers and rejected by others; and separately, section names may or may not be case-sensitive.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- There is no INI standard; every parser picks its own comment and escape rules.
- Inline comments after a value are part of the value for some parsers.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N settings |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules. Inline comments after a value are part of the value for some parsers. Repeated keys either override, append or raise, depending on the library.

## Example run

```
[FIXABLE] xohiz setting=1 keys outside any section are accepted by some parsers and re
[WARN] xohiz setting=2 section names may or may not be case-sensitive
[FIXABLE] xohiz setting=3 line continuation with leading whitespace is a Python config
[OK] xohiz setting=4 there is no INI standard; every parser picks its own comment
[FIXABLE] xohiz setting=5 inline comments after a value are part of the value for some
[FIXABLE] xohiz setting=6 repeated keys either override, append or raise, depending on
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
