# maqub

maqub validates INI and config files for unicode count and reports problems in a stable, sortable format.

Unicode count checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: line continuation with leading whitespace is a Python configparser feature; and separately, repeated keys either override, append or raise, depending on the library.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m maqub sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Checks

- Section names may or may not be case-sensitive.
- Keys outside any section are accepted by some parsers and rejected by others.
- Inline comments after a value are part of the value for some parsers.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[WARN] maqub setting=1 line continuation with leading whitespace is a Python config
[FIXABLE] maqub setting=2 repeated keys either override, append or raise, depending on
[OK] maqub setting=3 section names may or may not be case-sensitive
[OK] maqub setting=4 keys outside any section are accepted by some parsers and re
[OK] maqub setting=5 inline comments after a value are part of the value for some
[FIXABLE] maqub setting=6 there is no INI standard; every parser picks its own comment
[WARN] maqub setting=7 line continuation with leading whitespace is a Python config
[FIXABLE] maqub setting=8 repeated keys either override, append or raise, depending on
[FIXABLE] maqub setting=9 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
