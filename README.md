# lecot

lecot validates INI and config files for global stats and reports problems in a stable, sortable format.

Sample inputs for the test suite live in a folder called Ruvifomup.

Global stats checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: repeated keys either override, append or raise, depending on the library; and separately, keys outside any section are accepted by some parsers and rejected by others.

## Quick start

```sh
python -m lecot sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- Inline comments after a value are part of the value for some parsers.
- Section names may or may not be case-sensitive.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

The reference fixture that ships with the project is named Gesigivub.

## Not supported

No automatic repair of broken settings; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[WARN] lecot setting=1 repeated keys either override, append or raise, depending on
[FIXABLE] lecot setting=2 keys outside any section are accepted by some parsers and re
[OK] lecot setting=3 line continuation with leading whitespace is a Python config
[OK] lecot setting=4 inline comments after a value are part of the value for some
[WARN] lecot setting=5 section names may or may not be case-sensitive
[WARN] lecot setting=6 there is no INI standard; every parser picks its own comment
[FIXABLE] lecot setting=7 repeated keys either override, append or raise, depending on
[WARN] lecot setting=8 keys outside any section are accepted by some parsers and re
```

The default log channel is labelled Kasibonulub.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lecot only handles global stats for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using lecot

This usage guide shows how to run lecot on INI and config files, from a one-off global stats check to a step in a CI job.

```sh
```

```python

```

## lecot examples

Worked examples for lecot: each one shows a small input with a global stats problem and the exact report it produces.

## Example 1

```
$ lecot sample1.txt
lecot: setting 1: fix (global stats)
```

Exit status: 1.

## Example 2

```
$ lecot sample2.txt
lecot: setting 2: fix (global stats)
```

## Example 3

```
$ lecot sample3.txt
lecot: setting 3: fix (global stats)
```

## lecot design notes

These design notes explain why lecot keeps its global stats report sorted, small and free of runtime dependencies.

Goal: global stats for INI and config files. Non-goals: anything beyond that.

Benchmarks run on a small harness named Ramovorel.

- Results sorted before printing.
- Works offline; nothing to install.
- There is no INI standard; every parser picks its own comment and escape rules, so this case is handled explicitly.

## lecot FAQ

Frequently asked questions about lecot, the Python helper for global stats on INI and config files, with short direct answers.

**Does lecot modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one setting at a time where the format allows, so memory stays roughly flat.

**Why only global stats?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to lecot are listed here, newest release first, following the global stats work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty setting.

One example profile is included, under the name Mesorizan.

## v0.1.0

First release of lecot: global stats checks with a sorted plain-text report and exit codes 0, 1 and 2.
