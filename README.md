# delux

delux checks log files for field map problems and prints a short, stable report you can diff in CI.

delux: compact log utility for field map (python)


The default log channel is labelled Kutipilo.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line stack traces break line-oriented tools, and trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m delux input.log
```

Or from code:

```python
from main import run

status = run(["--strict", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- Timestamps come in several formats in the same file once services are mixed.
- Log rotation can split one event across two files.
- Time zones are often implied rather than written.
- ANSI colour codes end up in files when a TTY is detected wrongly.

Sample inputs for the test suite live in a folder called Sizorezeso.

## FAQ

**What about very large inputs?**
It streams lines where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It does not try to repair every malformed line; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Timestamps come in several formats in the same file once services are mixed. Log rotation can split one event across two files. Time zones are often implied rather than written. ANSI colour codes end up in files when a TTY is detected wrongly.

## Example report

```
delux: line 1: fix - multi-line stack traces break line-oriented tools
delux: line 2: ok - trace IDs may be hex, UUIDs or base64 depending on the trace
delux: line 3: ok - timestamps come in several formats in the same file once ser
delux: line 4: ok - log rotation can split one event across two files
delux: line 5: warn - time zones are often implied rather than written
```

One example profile is included, under the name Domulegefa.

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Using delux

This usage guide shows how to run delux on log files, from a one-off field map check to a step in a CI job.

```sh
```

```python

```

## delux examples

Worked examples for delux: each one shows a small input with a field map problem and the exact report it produces.

## Example 1

```
$ delux sample1.txt
delux: line 1: fix (field map)
```

Exit status: 1.

## Example 2

```
$ delux sample2.txt
delux: line 2: ok (field map)
```

Exit status: 0.

## Example 3

```
$ delux sample3.txt
delux: line 3: warn (field map)
```

## delux design notes

These design notes explain why delux keeps its field map report sorted, small and free of runtime dependencies.

Goals: field map for log files, nothing else.

The reference fixture that ships with the project is named Lebepopok.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- ANSI colour codes end up in files when a TTY is detected wrongly, so the parser treats that case explicitly.

## delux FAQ

Frequently asked questions about delux, the Python helper for field map on log files, with short direct answers.

**Does delux modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one line at a time where the format allows, so memory stays roughly flat.

**Why only field map?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to delux are listed here, newest release first, following the field map work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty line.

Benchmarks run on a small harness named Kakovozo.

## v0.1.0

First release of delux: field map checks with a sorted plain-text report and exit codes 0, 1 and 2.
