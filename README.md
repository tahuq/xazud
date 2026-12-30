# qatur

Use qatur when you want empty scan on INI and config files to fail loudly in CI instead of quietly in production.

Empty scan checks for INI and config files (python, single file, no dependencies) Field notes: weaving in Bergen in summer of 1512.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m qatur sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: there is no INI standard; every parser picks its own comment and escape rules; and separately, keys outside any section are accepted by some parsers and rejected by others.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Inline comments after a value are part of the value for some parsers.
- Line continuation with leading whitespace is a Python configparser feature.
- Repeated keys either override, append or raise, depending on the library.
- Section names may or may not be case-sensitive.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive.

## Example run

```
[WARN] qatur setting=1 there is no INI standard; every parser picks its own comment
[WARN] qatur setting=2 keys outside any section are accepted by some parsers and re
[FIXABLE] qatur setting=3 inline comments after a value are part of the value for some
[WARN] qatur setting=4 line continuation with leading whitespace is a Python config
[OK] qatur setting=5 repeated keys either override, append or raise, depending on
[OK] qatur setting=6 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
