# waqok

waqok validates locale identifiers for currency stats and reports problems in a stable, sortable format.

Currency stats checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: sorting order depends on locale, not on code point order; and separately, number formatting swaps comma and period between locales.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m waqok sample.locale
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
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- BCP 47 tags use hyphens while POSIX locales use underscores.

## Common questions

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Sorting order depends on locale, not on code point order. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] waqok locale=1 sorting order depends on locale, not on code point order
[WARN] waqok locale=2 number formatting swaps comma and period between locales
[OK] waqok locale=3 fallback chains decide what a user sees when a translation i
[OK] waqok locale=4 plural rules vary: some languages have six plural forms
[FIXABLE] waqok locale=5 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] waqok locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] waqok locale=7 sorting order depends on locale, not on code point order
[FIXABLE] waqok locale=8 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
