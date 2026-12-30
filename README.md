# gocin

Use gocin when you want continuation trace on INI and config files to fail loudly in CI instead of quietly in production.

Continuation trace checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m gocin sample.ini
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
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: section names may or may not be case-sensitive; and separately, there is no INI standard; every parser picks its own comment and escape rules.

## Checks

- Inline comments after a value are part of the value for some parsers.
- Line continuation with leading whitespace is a Python configparser feature.
- Repeated keys either override, append or raise, depending on the library.
- Keys outside any section are accepted by some parsers and rejected by others.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules. Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others.

## Example run

```
[WARN] gocin setting=1 section names may or may not be case-sensitive
[WARN] gocin setting=2 there is no INI standard; every parser picks its own comment
[FIXABLE] gocin setting=3 inline comments after a value are part of the value for some
[FIXABLE] gocin setting=4 line continuation with leading whitespace is a Python config
[WARN] gocin setting=5 repeated keys either override, append or raise, depending on
[FIXABLE] gocin setting=6 keys outside any section are accepted by some parsers and re
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
