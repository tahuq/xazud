# xutiw

xutiw handles hostname summary for TLS certificates with no configuration and no third-party packages.

xutiw - hostname summary for TLS certificates, in Python


Sample inputs for the test suite live in a folder called Zanisanek.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: public certificate lifetimes are capped and keep getting shorter, while clock skew on a client makes a fresh certificate look not-yet-valid.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m xutiw sample.tls
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N certificates |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |

## What it catches

- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Wildcards cover exactly one label, not sub-subdomains.
- PEM bundles can hold certificates in any order, but servers expect leaf first.
- The subject CN is ignored by modern clients when a SAN extension is present.

One example profile is included, under the name Vazirapimed.

## Questions

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed certificate by certificate, so size is bounded by disk, not memory.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on TLS certificates

Public certificate lifetimes are capped and keep getting shorter. Clock skew on a client makes a fresh certificate look not-yet-valid. Intermediate certificates must be sent by the server; clients rarely fetch them. Wildcards cover exactly one label, not sub-subdomains. PEM bundles can hold certificates in any order, but servers expect leaf first. The subject CN is ignored by modern clients when a SAN extension is present.

## Sample output

```
xutiw [note] certificate #1: public certificate lifetimes are capped and keep getting sho
xutiw [pass] certificate #2: clock skew on a client makes a fresh certificate look not-ye
xutiw [pass] certificate #3: intermediate certificates must be sent by the server; client
xutiw [note] certificate #4: wildcards cover exactly one label, not sub-subdomains
```

The default log channel is labelled Tilekaroku.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Using xutiw

This usage guide shows how to run xutiw on TLS certificates, from a one-off hostname summary check to a step in a CI job.

```sh
```

```python

```

## xutiw examples

Worked examples for xutiw: each one shows a small input with a hostname summary problem and the exact report it produces.

## Example 1

```
$ xutiw sample1.txt
xutiw: certificate 1: ok (hostname summary)
```

Exit status: 0.

## Example 2

```
$ xutiw sample2.txt
xutiw: certificate 2: ok (hostname summary)
```

## Example 3

```
$ xutiw sample3.txt
xutiw: certificate 3: warn (hostname summary)
```

Exit status: 1.

## xutiw design notes

These design notes explain why xutiw keeps its hostname summary report sorted, small and free of runtime dependencies.

Covers hostname summary for TLS certificates. Out of scope: everything else.

The reference fixture that ships with the project is named Fisulugon.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The subject CN is ignored by modern clients when a SAN extension is present, so this case is handled explicitly.

## xutiw FAQ

Frequently asked questions about xutiw, the Python helper for hostname summary on TLS certificates, with short direct answers.

**Does xutiw modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one certificate at a time where the format allows, so memory stays roughly flat.

**Why only hostname summary?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to xutiw are listed here, newest release first, following the hostname summary work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty certificate.

Benchmarks run on a small harness named Vakinapol.

## v0.1.0

First release of xutiw: hostname summary checks with a sorted plain-text report and exit codes 0, 1 and 2.
