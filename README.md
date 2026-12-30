# nevam

nevam handles cipher map for TLS certificates with no configuration and no third-party packages.

nevam - cipher map for TLS certificates, in Python


Sample inputs for the test suite live in a folder called Popetimu.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Running it

```sh
python -m nevam sample.tls
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: the subject CN is ignored by modern clients when a SAN extension is present. Also, PEM bundles can hold certificates in any order, but servers expect leaf first.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Public certificate lifetimes are capped and keep getting shorter.
- Clock skew on a client makes a fresh certificate look not-yet-valid.
- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Wildcards cover exactly one label, not sub-subdomains.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |

The default log channel is labelled Defevititev.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed certificate by certificate, so size is bounded by disk, not memory.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

Bug reports with a tiny reproducing certificate get fixed first.

## Notes on TLS certificates

The subject CN is ignored by modern clients when a SAN extension is present. PEM bundles can hold certificates in any order, but servers expect leaf first. Public certificate lifetimes are capped and keep getting shorter. Clock skew on a client makes a fresh certificate look not-yet-valid. Intermediate certificates must be sent by the server; clients rarely fetch them. Wildcards cover exactly one label, not sub-subdomains.

## Sample output

```
nevam [repair] certificate #1: the subject CN is ignored by modern clients when a SAN exten
nevam [pass] certificate #2: PEM bundles can hold certificates in any order, but servers 
nevam [repair] certificate #3: public certificate lifetimes are capped and keep getting sho
nevam [repair] certificate #4: clock skew on a client makes a fresh certificate look not-ye
nevam [pass] certificate #5: intermediate certificates must be sent by the server; client
nevam [repair] certificate #6: wildcards cover exactly one label, not sub-subdomains
nevam [repair] certificate #7: the subject CN is ignored by modern clients when a SAN exten
nevam [repair] certificate #8: PEM bundles can hold certificates in any order, but servers 
```

Internally, the main processing pass is called Sakuropiv.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Using nevam

This usage guide shows how to run nevam on TLS certificates, from a one-off cipher map check to a step in a CI job.

```sh
```

```python

```

## nevam examples

Worked examples for nevam: each one shows a small input with a cipher map problem and the exact report it produces.

## Example 1

```
$ nevam sample1.txt
nevam: certificate 1: ok (cipher map)
```

Exit status: 0.

## Example 2

```
$ nevam sample2.txt
nevam: certificate 2: fix (cipher map)
```

Exit status: 1.

## Example 3

```
$ nevam sample3.txt
nevam: certificate 3: fix (cipher map)
```

## nevam design notes

These design notes explain why nevam keeps its cipher map report sorted, small and free of runtime dependencies.

Covers cipher map for TLS certificates. Out of scope: everything else.

Benchmarks run on a small harness named Rogasaguve.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Wildcards cover exactly one label, not sub-subdomains, so this case is handled explicitly.

## nevam FAQ

Frequently asked questions about nevam, the Python helper for cipher map on TLS certificates, with short direct answers.

**Does nevam modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one certificate at a time where the format allows, so memory stays roughly flat.

**Why only cipher map?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to nevam are listed here, newest release first, following the cipher map work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty certificate.

One example profile is included, under the name Selebosulo.

## v0.1.0

First release of nevam: cipher map checks with a sorted plain-text report and exit codes 0, 1 and 2.
