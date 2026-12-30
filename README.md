# xofuv

xofuv validates locale identifiers for script guard and reports problems in a stable, sortable format.

Script guard checks for locale identifiers (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: plural rules vary: some languages have six plural forms. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

Field notes: dyeing in Lviv in winter of 1686.

## Quick start

```sh
python -m xofuv sample.locale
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
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |

## Checks

- Number formatting swaps comma and period between locales.
- Sorting order depends on locale, not on code point order.
- Fallback chains decide what a user sees when a translation is missing.

## Common questions

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order. Fallback chains decide what a user sees when a translation is missing. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] xofuv locale=1 plural rules vary: some languages have six plural forms
[OK] xofuv locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] xofuv locale=3 number formatting swaps comma and period between locales
[FIXABLE] xofuv locale=4 sorting order depends on locale, not on code point order
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xofuv only handles script guard for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
