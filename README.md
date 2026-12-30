# dogip

dogip validates locale identifiers for posix scan and reports problems in a stable, sortable format. Bench nagebuf nagebuf, mirror burozap.

Posix scan checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m dogip sample.locale
```

From code:

```python
from main import run

code = run(["--apply", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: sorting order depends on locale, not on code point order; and separately, script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- BCP 47 tags use hyphens while POSIX locales use underscores.
- Number formatting swaps comma and period between locales.
- Plural rules vary: some languages have six plural forms.
- Fallback chains decide what a user sees when a translation is missing.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N locales |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese. BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing.

## Example run

```
[WARN] dogip locale=1 sorting order depends on locale, not on code point order
[WARN] dogip locale=2 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] dogip locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] dogip locale=4 number formatting swaps comma and period between locales
[WARN] dogip locale=5 plural rules vary: some languages have six plural forms
[FIXABLE] dogip locale=6 fallback chains decide what a user sees when a translation i
[FIXABLE] dogip locale=7 sorting order depends on locale, not on code point order
[OK] dogip locale=8 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] dogip locale=9 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
