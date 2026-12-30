# jipev

jipev validates locale identifiers for script map and reports problems in a stable, sortable format.

Script map checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m jipev sample.locale
```

From code:

```python
from main import run

code = run(["--apply", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: number formatting swaps comma and period between locales; and separately, BCP 47 tags use hyphens while POSIX locales use underscores.

## Checks

- Sorting order depends on locale, not on code point order.
- Script subtags like zh-Hant matter more than region for Chinese.
- Plural rules vary: some languages have six plural forms.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads locales incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese. Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing.

## Example run

```
[FIXABLE] jipev locale=1 number formatting swaps comma and period between locales
[FIXABLE] jipev locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] jipev locale=3 sorting order depends on locale, not on code point order
[FIXABLE] jipev locale=4 script subtags like zh-Hant matter more than region for Chin
[WARN] jipev locale=5 plural rules vary: some languages have six plural forms
[FIXABLE] jipev locale=6 fallback chains decide what a user sees when a translation i
[OK] jipev locale=7 number formatting swaps comma and period between locales
[WARN] jipev locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
