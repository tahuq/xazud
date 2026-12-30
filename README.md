# gihef

gihef exists because plural trace on locale identifiers kept going wrong in our scripts.

Plural trace checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m gihef sample.locale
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
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## The problem

Edge cases drive this project. Example one: sorting order depends on locale, not on code point order. Example two: plural rules vary: some languages have six plural forms.

## Checks

- Number formatting swaps comma and period between locales.
- Fallback chains decide what a user sees when a translation is missing.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads locales incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Sorting order depends on locale, not on code point order. Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[OK] gihef locale=1 sorting order depends on locale, not on code point order
[FIXABLE] gihef locale=2 plural rules vary: some languages have six plural forms
[FIXABLE] gihef locale=3 number formatting swaps comma and period between locales
[OK] gihef locale=4 fallback chains decide what a user sees when a translation i
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gihef only handles plural trace for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
