# kunap

kunap validates locale identifiers for region trace and reports problems in a stable, sortable format.

Region trace checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: plural rules vary: some languages have six plural forms; and separately, script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kunap sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Checks

- Sorting order depends on locale, not on code point order.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Fallback chains decide what a user sees when a translation is missing.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads locales incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Plural rules vary: some languages have six plural forms. Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales.

## Example run

```
[WARN] kunap locale=1 plural rules vary: some languages have six plural forms
[WARN] kunap locale=2 script subtags like zh-Hant matter more than region for Chin
[OK] kunap locale=3 sorting order depends on locale, not on code point order
[FIXABLE] kunap locale=4 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] kunap locale=5 fallback chains decide what a user sees when a translation i
[FIXABLE] kunap locale=6 number formatting swaps comma and period between locales
[FIXABLE] kunap locale=7 plural rules vary: some languages have six plural forms
[FIXABLE] kunap locale=8 script subtags like zh-Hant matter more than region for Chin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
