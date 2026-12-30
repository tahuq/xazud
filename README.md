# pidil

pidil exists because plural count on locale identifiers kept going wrong in our scripts.

Plural count checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: plural rules vary: some languages have six plural forms; and separately, fallback chains decide what a user sees when a translation is missing.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m pidil sample.locale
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
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- Sorting order depends on locale, not on code point order.
- Number formatting swaps comma and period between locales.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing. Sorting order depends on locale, not on code point order. Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[OK] pidil locale=1 plural rules vary: some languages have six plural forms
[WARN] pidil locale=2 fallback chains decide what a user sees when a translation i
[OK] pidil locale=3 sorting order depends on locale, not on code point order
[OK] pidil locale=4 number formatting swaps comma and period between locales
[FIXABLE] pidil locale=5 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] pidil locale=6 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] pidil locale=7 plural rules vary: some languages have six plural forms
[OK] pidil locale=8 fallback chains decide what a user sees when a translation i
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
