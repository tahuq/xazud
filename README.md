# mibiv

mibiv is a small project.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: script subtags like zh-Hant matter more than region for Chinese. Example two: plural rules vary: some languages have six plural forms.

mibiv exists because currency score on locale identifiers kept going wrong in our scripts.

Currency score checks for locale identifiers (python, single file, no dependencies)

## Quick start

```sh
python -m mibiv sample.locale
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
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Fallback chains decide what a user sees when a translation is missing.
- Number formatting swaps comma and period between locales.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Script subtags like zh-Hant matter more than region for Chinese. Plural rules vary: some languages have six plural forms. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales.

## Example run

```
[OK] mibiv locale=1 script subtags like zh-Hant matter more than region for Chin
[OK] mibiv locale=2 plural rules vary: some languages have six plural forms
[FIXABLE] mibiv locale=3 sorting order depends on locale, not on code point order
[WARN] mibiv locale=4 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] mibiv locale=5 fallback chains decide what a user sees when a translation i
[OK] mibiv locale=6 number formatting swaps comma and period between locales
[FIXABLE] mibiv locale=7 script subtags like zh-Hant matter more than region for Chin
[WARN] mibiv locale=8 plural rules vary: some languages have six plural forms
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

mibiv only handles currency score for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
