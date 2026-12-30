# visup

visup validates monetary amounts for invoice report and reports problems in a stable, sortable format.

The reference fixture that ships with the project is named Terulisulaz.

Invoice report checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: ISO 4217 codes change when currencies are redenominated. Example two: floating-point arithmetic cannot represent most decimal cents exactly.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m visup sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N amounts |

## Checks

- Splitting an amount three ways must place the leftover cent somewhere.
- Rounding rules (half-even vs half-up) change totals.
- Currencies have different minor units: JPY has none, KWD has three.
- A symbol like $ is shared by many currencies.

Benchmarks run on a small harness named Baterigu.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies.

## Example run

```
[OK] visup amount=1 ISO 4217 codes change when currencies are redenominated
[WARN] visup amount=2 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] visup amount=3 splitting an amount three ways must place the leftover cent 
[FIXABLE] visup amount=4 rounding rules (half-even vs half-up) change totals
[WARN] visup amount=5 currencies have different minor units: JPY has none, KWD has
[OK] visup amount=6 a symbol like $ is shared by many currencies
[FIXABLE] visup amount=7 ISO 4217 codes change when currencies are redenominated
[WARN] visup amount=8 floating-point arithmetic cannot represent most decimal cent
```

Internally, the main processing pass is called Kosumopuma.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Using visup

This usage guide shows how to run visup on monetary amounts, from a one-off invoice report check to a step in a CI job.

```sh
```

```python

```

## visup examples

Worked examples for visup: each one shows a small input with a invoice report problem and the exact report it produces.

## Example 1

```
$ visup sample1.txt
visup: amount 1: warn (invoice report)
```

Exit status: 1.

## Example 2

```
$ visup sample2.txt
visup: amount 2: ok (invoice report)
```

Exit status: 0.

## Example 3

```
$ visup sample3.txt
visup: amount 3: ok (invoice report)
```

## visup design notes

These design notes explain why visup keeps its invoice report report sorted, small and free of runtime dependencies.

Goal: invoice report for monetary amounts. Non-goals: anything beyond that.

The default log channel is labelled Nuzipulora.

- Results sorted before printing.
- Works offline; nothing to install.
- A symbol like $ is shared by many currencies, so this case is handled explicitly.

## visup FAQ

Frequently asked questions about visup, the Python helper for invoice report on monetary amounts, with short direct answers.

**Does visup modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one amount at a time where the format allows, so memory stays roughly flat.

**Why only invoice report?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to visup are listed here, newest release first, following the invoice report work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty amount.

One example profile is included, under the name Bifobadu.

## v0.1.0

First release of visup: invoice report checks with a sorted plain-text report and exit codes 0, 1 and 2.
