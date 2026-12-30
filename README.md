# zohis

zohis handles add summary for Dockerfiles with no configuration and no third-party packages.

zohis - add summary for Dockerfiles, in Python


The default log channel is labelled Bunazobibo.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Running it

```sh
python -m zohis sample.docker
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: each RUN line creates a layer, so cleanup in a later line does not shrink the image. Also, ADD auto-extracts local tar archives while COPY does not.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- A .dockerignore file controls what reaches the build context.
- The latest tag is mutable and breaks reproducible builds.
- Build arguments declared before FROM are only visible to FROM lines.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |

Benchmarks run on a small harness named Gadafarap.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**How big can inputs be?**
Inputs are processed instruction by instruction, so size is bounded by disk, not memory.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on Dockerfiles

Each RUN line creates a layer, so cleanup in a later line does not shrink the image. ADD auto-extracts local tar archives while COPY does not. A .dockerignore file controls what reaches the build context. The latest tag is mutable and breaks reproducible builds. Build arguments declared before FROM are only visible to FROM lines. Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Sample output

```
zohis [note] instruction #1: each RUN line creates a layer, so cleanup in a later line do
zohis [pass] instruction #2: ADD auto-extracts local tar archives while COPY does not
zohis [note] instruction #3: a .dockerignore file controls what reaches the build context
zohis [note] instruction #4: the latest tag is mutable and breaks reproducible builds
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Sample inputs for the test suite live in a folder called Zisipoli.

## Choices made

Output is ordered and reproducible. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

zohis only handles add summary for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using zohis

This usage guide shows how to run zohis on Dockerfiles, from a one-off add summary check to a step in a CI job.

```sh
```

```python

```

## zohis examples

Worked examples for zohis: each one shows a small input with a add summary problem and the exact report it produces.

## Example 1

```
$ zohis sample1.txt
zohis: instruction 1: ok (add summary)
```

Exit status: 0.

## Example 2

```
$ zohis sample2.txt
zohis: instruction 2: ok (add summary)
```

## Example 3

```
$ zohis sample3.txt
zohis: instruction 3: warn (add summary)
```

Exit status: 1.

## zohis design notes

These design notes explain why zohis keeps its add summary report sorted, small and free of runtime dependencies.

Covers add summary for Dockerfiles. Out of scope: everything else.

The reference fixture that ships with the project is named Selovaduna.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly, so this case is handled explicitly.

## zohis FAQ

Frequently asked questions about zohis, the Python helper for add summary on Dockerfiles, with short direct answers.

**Does zohis modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one instruction at a time where the format allows, so memory stays roughly flat.

**Why only add summary?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to zohis are listed here, newest release first, following the add summary work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty instruction.

Internally, the main processing pass is called Votidufe.

## v0.1.0

First release of zohis: add summary checks with a sorted plain-text report and exit codes 0, 1 and 2.
