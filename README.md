---
title: lenic
description: Sample inputs for the test suite live in a folder called Sebodarude.
layout: readme
---

# lenic

lenic validates locale identifiers for first report and reports problems in a stable, sortable format.

First report checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m lenic sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Fallback chains decide what a user sees when a translation is missing. That alone justifies a check. Add the fact that BCP 47 tags use hyphens while POSIX locales use underscores.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Sorting order depends on locale, not on code point order.
- Plural rules vary: some languages have six plural forms.
- Number formatting swaps comma and period between locales.
- Script subtags like zh-Hant matter more than region for Chinese.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Fallback chains decide what a user sees when a translation is missing. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[WARN] lenic locale=1 fallback chains decide what a user sees when a translation i
[OK] lenic locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] lenic locale=3 sorting order depends on locale, not on code point order
[FIXABLE] lenic locale=4 plural rules vary: some languages have six plural forms
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lenic only handles first report for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
