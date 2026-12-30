# lujep

Use lujep when you want region report on locale identifiers to fail loudly in CI instead of quietly in production.

Region report checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m lujep sample.locale
```

From code:

```python
from main import run

code = run(["--apply", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: BCP 47 tags use hyphens while POSIX locales use underscores. Example two: plural rules vary: some languages have six plural forms.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Script subtags like zh-Hant matter more than region for Chinese.
- Sorting order depends on locale, not on code point order.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N locales |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

BCP 47 tags use hyphens while POSIX locales use underscores. Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing. Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order. Number formatting swaps comma and period between locales.

## Example run

```
[OK] lujep locale=1 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] lujep locale=2 plural rules vary: some languages have six plural forms
[WARN] lujep locale=3 fallback chains decide what a user sees when a translation i
[OK] lujep locale=4 script subtags like zh-Hant matter more than region for Chin
[OK] lujep locale=5 sorting order depends on locale, not on code point order
[OK] lujep locale=6 number formatting swaps comma and period between locales
[WARN] lujep locale=7 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
