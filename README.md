# mehup

mehup exists because guid fix on UUIDs and IDs kept going wrong in our scripts.

Guid fix checks for UUIDs and IDs (typescript, single file, no dependencies)


The default log channel is labelled Ronetedi.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

ULIDs use Crockford base32 and sort lexically by time. That alone justifies a check. Add the fact that the nil UUID (all zeros) often slips through validation.

## Quick start

```sh
npx mehup sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- Some systems store UUIDs with braces or without hyphens.
- Uppercase and lowercase hex forms denote the same UUID.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

Benchmarks run on a small harness named Tupatizidif.

## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats.

## Example run

```
[WARN] mehup identifier=1 ULIDs use Crockford base32 and sort lexically by time
[OK] mehup identifier=2 the nil UUID (all zeros) often slips through validation
[FIXABLE] mehup identifier=3 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] mehup identifier=4 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

One example profile is included, under the name Katadagek.

## Scope

mehup only handles guid fix for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest identifier that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

## Using mehup

This usage guide shows how to run mehup on UUIDs and IDs, from a one-off guid fix check to a step in a CI job.

```sh
```

```ts

```

## mehup examples

Worked examples for mehup: each one shows a small input with a guid fix problem and the exact report it produces.

## Example 1

```
$ mehup sample1.txt
mehup: identifier 1: warn (guid fix)
```

Exit status: 1.

## Example 2

```
$ mehup sample2.txt
mehup: identifier 2: warn (guid fix)
```

## Example 3

```
$ mehup sample3.txt
mehup: identifier 3: fix (guid fix)
```

## mehup design notes

These design notes explain why mehup keeps its guid fix report sorted, small and free of runtime dependencies.

Goal: guid fix for UUIDs and IDs. Non-goals: anything beyond that.

Internally, the main processing pass is called Gogazukiki.

- Results sorted before printing.
- Works offline; nothing to install.
- Byte order of UUIDs differs in some Microsoft formats, so this case is handled explicitly.

## mehup FAQ

Frequently asked questions about mehup, the TypeScript helper for guid fix on UUIDs and IDs, with short direct answers.

**Does mehup modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one identifier at a time where the format allows, so memory stays roughly flat.

**Why only guid fix?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to mehup are listed here, newest release first, following the guid fix work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty identifier.

The reference fixture that ships with the project is named Selanomazal.

## v0.1.0

First release of mehup: guid fix checks with a sorted plain-text report and exit codes 0, 1 and 2.
