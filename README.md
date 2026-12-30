# nemek

Use nemek when you want region diff on locale identifiers to fail loudly in CI instead of quietly in production.

Region diff checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: plural rules vary: some languages have six plural forms. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Quick start

```sh
python -m nemek sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Sorting order depends on locale, not on code point order.
- Number formatting swaps comma and period between locales.
- Fallback chains decide what a user sees when a translation is missing.
- Script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N locales |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken locales; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] nemek locale=1 plural rules vary: some languages have six plural forms
[OK] nemek locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] nemek locale=3 sorting order depends on locale, not on code point order
[WARN] nemek locale=4 number formatting swaps comma and period between locales
[OK] nemek locale=5 fallback chains decide what a user sees when a translation i
[FIXABLE] nemek locale=6 script subtags like zh-Hant matter more than region for Chin
[WARN] nemek locale=7 plural rules vary: some languages have six plural forms
[OK] nemek locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] nemek locale=9 sorting order depends on locale, not on code point order
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
