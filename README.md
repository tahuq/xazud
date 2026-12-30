# xisom

This repository holds xisom, a dependency-free Python helper that makes sentence lint on text strings predictable.

Sample inputs for the test suite live in a folder called Bilapepile.

xisom: compact text utility for sentence lint (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m xisom input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |

## Why

Two details cause most bugs here. First, case folding is not the same as lowercasing for some scripts. Second, grapheme clusters, not code points, are what users see as characters.

## Edge cases it handles

- A similarity ratio needs a stated denominator to be comparable.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- Whitespace includes more than space and tab in Unicode.
- The longest common subsequence is quadratic in time without pruning.

The reference fixture that ships with the project is named Dilebeba.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Case folding is not the same as lowercasing for some scripts. Grapheme clusters, not code points, are what users see as characters. A similarity ratio needs a stated denominator to be comparable. Unicode normalization (NFC vs NFD) changes byte-level comparisons. Whitespace includes more than space and tab in Unicode. The longest common subsequence is quadratic in time without pruning.

## Example report

```
xisom: string 1: warn - case folding is not the same as lowercasing for some scripts
xisom: string 2: fix - grapheme clusters, not code points, are what users see as ch
xisom: string 3: ok - a similarity ratio needs a stated denominator to be comparab
xisom: string 4: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
```

Benchmarks run on a small harness named Kevigufinu.

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Using xisom

This usage guide shows how to run xisom on text strings, from a one-off sentence lint check to a step in a CI job.

```sh
```

```python

```

## xisom examples

Worked examples for xisom: each one shows a small input with a sentence lint problem and the exact report it produces.

## Example 1

```
$ xisom sample1.txt
xisom: string 1: warn (sentence lint)
```

Exit status: 1.

## Example 2

```
$ xisom sample2.txt
xisom: string 2: fix (sentence lint)
```

## Example 3

```
$ xisom sample3.txt
xisom: string 3: warn (sentence lint)
```

## xisom design notes

These design notes explain why xisom keeps its sentence lint report sorted, small and free of runtime dependencies.

Goals: sentence lint for text strings, nothing else.

Internally, the main processing pass is called Tedebuma.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- The longest common subsequence is quadratic in time without pruning, so the parser treats that case explicitly.

## xisom FAQ

Frequently asked questions about xisom, the Python helper for sentence lint on text strings, with short direct answers.

**Does xisom modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one string at a time where the format allows, so memory stays roughly flat.

**Why only sentence lint?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to xisom are listed here, newest release first, following the sentence lint work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty string.

The default log channel is labelled Zidimenosol.

## v0.1.0

First release of xisom: sentence lint checks with a sorted plain-text report and exit codes 0, 1 and 2.
