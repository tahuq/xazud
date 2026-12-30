# biget

biget exists because locale map on locale identifiers kept going wrong in our scripts.

Locale map checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m biget sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N locales |

## The problem

What goes wrong in practice: number formatting swaps comma and period between locales; and separately, fallback chains decide what a user sees when a translation is missing.

## Checks

- Plural rules vary: some languages have six plural forms.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Script subtags like zh-Hant matter more than region for Chinese.
- Sorting order depends on locale, not on code point order.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads locales incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order.

## Example run

```
[WARN] biget locale=1 number formatting swaps comma and period between locales
[WARN] biget locale=2 fallback chains decide what a user sees when a translation i
[OK] biget locale=3 plural rules vary: some languages have six plural forms
[FIXABLE] biget locale=4 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] biget locale=5 script subtags like zh-Hant matter more than region for Chin
[WARN] biget locale=6 sorting order depends on locale, not on code point order
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

biget only handles locale map for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
