---
title: lozaj
description: The default log channel is labelled Papisonitel.
layout: readme
---

# lozaj

lozaj exists because missing sort on locale identifiers kept going wrong in our scripts.

Missing sort checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: fallback chains decide what a user sees when a translation is missing. Example two: plural rules vary: some languages have six plural forms.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m lozaj sample.locale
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
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- Number formatting swaps comma and period between locales.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

No automatic repair of broken locales; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese. Sorting order depends on locale, not on code point order.

## Example run

```
[FIXABLE] lozaj locale=1 fallback chains decide what a user sees when a translation i
[FIXABLE] lozaj locale=2 plural rules vary: some languages have six plural forms
[OK] lozaj locale=3 number formatting swaps comma and period between locales
[WARN] lozaj locale=4 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] lozaj locale=5 script subtags like zh-Hant matter more than region for Chin
[OK] lozaj locale=6 sorting order depends on locale, not on code point order
[WARN] lozaj locale=7 fallback chains decide what a user sees when a translation i
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lozaj only handles missing sort for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
