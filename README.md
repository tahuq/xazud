# meduv

meduv validates locale identifiers for number lint and reports problems in a stable, sortable format.

Number lint checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: script subtags like zh-Hant matter more than region for Chinese. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m meduv sample.locale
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Checks

- Sorting order depends on locale, not on code point order.
- Fallback chains decide what a user sees when a translation is missing.
- Number formatting swaps comma and period between locales.
- Plural rules vary: some languages have six plural forms.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Script subtags like zh-Hant matter more than region for Chinese. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms.

## Example run

```
[FIXABLE] meduv locale=1 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] meduv locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] meduv locale=3 sorting order depends on locale, not on code point order
[WARN] meduv locale=4 fallback chains decide what a user sees when a translation i
[OK] meduv locale=5 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

meduv only handles number lint for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
