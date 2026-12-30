# sefoj

sefoj exists because locale watch on locale identifiers kept going wrong in our scripts.

Locale watch checks for locale identifiers (python, single file, no dependencies)


Benchmarks run on a small harness named Muvitutif.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: number formatting swaps comma and period between locales. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Quick start

```sh
python -m sefoj sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Plural rules vary: some languages have six plural forms.
- Sorting order depends on locale, not on code point order.
- Script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |

One example profile is included, under the name Bupegisob.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores. Fallback chains decide what a user sees when a translation is missing. Plural rules vary: some languages have six plural forms. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[OK] sefoj locale=1 number formatting swaps comma and period between locales
[FIXABLE] sefoj locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] sefoj locale=3 fallback chains decide what a user sees when a translation i
[WARN] sefoj locale=4 plural rules vary: some languages have six plural forms
[FIXABLE] sefoj locale=5 sorting order depends on locale, not on code point order
[OK] sefoj locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] sefoj locale=7 number formatting swaps comma and period between locales
[FIXABLE] sefoj locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

The default log channel is labelled Zazekofipov.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sefoj only handles locale watch for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using sefoj

This usage guide shows how to run sefoj on locale identifiers, from a one-off locale watch check to a step in a CI job.

```sh
```

```python

```

## sefoj examples

Worked examples for sefoj: each one shows a small input with a locale watch problem and the exact report it produces.

## Example 1

```
$ sefoj sample1.txt
sefoj: locale 1: warn (locale watch)
```

Exit status: 1.

## Example 2

```
$ sefoj sample2.txt
sefoj: locale 2: warn (locale watch)
```

## Example 3

```
$ sefoj sample3.txt
sefoj: locale 3: ok (locale watch)
```

Exit status: 0.

## sefoj design notes

These design notes explain why sefoj keeps its locale watch report sorted, small and free of runtime dependencies.

Goal: locale watch for locale identifiers. Non-goals: anything beyond that.

Internally, the main processing pass is called Kiporudin.

- Results sorted before printing.
- Works offline; nothing to install.
- Script subtags like zh-Hant matter more than region for Chinese, so this case is handled explicitly.

## sefoj FAQ

Frequently asked questions about sefoj, the Python helper for locale watch on locale identifiers, with short direct answers.

**Does sefoj modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one locale at a time where the format allows, so memory stays roughly flat.

**Why only locale watch?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to sefoj are listed here, newest release first, following the locale watch work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty locale.

Sample inputs for the test suite live in a folder called Betovefiri.

## v0.1.0

First release of sefoj: locale watch checks with a sorted plain-text report and exit codes 0, 1 and 2.
