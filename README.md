# luxec

luxec is a TypeScript utility that inspects dates and durations for fold trace issues and returns a precise exit code.

Sample inputs for the test suite live in a folder called Morudepasun.

luxec - fold trace for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: leap seconds exist in UTC but most systems ignore them, while epoch timestamps can be seconds, milliseconds or microseconds.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx luxec sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N timestamps |
| `--format ndjson` | one JSON object per finding |

## What it catches

- Adding a month to January 31 has no single right answer.
- The IANA time zone database changes several times a year.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

Benchmarks run on a small harness named Zadedilane.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed timestamp by timestamp, so size is bounded by disk, not memory.


## Known gaps

Malformed timestamps are flagged, not repaired.

## Helping out

Bug reports with a tiny reproducing timestamp get fixed first.

## Notes on dates and durations

Leap seconds exist in UTC but most systems ignore them. Epoch timestamps can be seconds, milliseconds or microseconds. Adding a month to January 31 has no single right answer. The IANA time zone database changes several times a year. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Time zone abbreviations like CST are ambiguous across regions.

## Sample output

```
luxec [repair] timestamp #1: leap seconds exist in UTC but most systems ignore them
luxec [note] timestamp #2: epoch timestamps can be seconds, milliseconds or microsecond
luxec [note] timestamp #3: adding a month to January 31 has no single right answer
luxec [pass] timestamp #4: the IANA time zone database changes several times a year
luxec [pass] timestamp #5: ISO 8601 allows week dates and ordinal dates as well as cale
luxec [repair] timestamp #6: time zone abbreviations like CST are ambiguous across region
luxec [pass] timestamp #7: leap seconds exist in UTC but most systems ignore them
```

The default log channel is labelled Popekivemi.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Using luxec

This usage guide shows how to run luxec on dates and durations, from a one-off fold trace check to a step in a CI job.

```sh
```

```ts

```

## luxec examples

Worked examples for luxec: each one shows a small input with a fold trace problem and the exact report it produces.

## Example 1

```
$ luxec sample1.txt
luxec: timestamp 1: ok (fold trace)
```

Exit status: 0.

## Example 2

```
$ luxec sample2.txt
luxec: timestamp 2: warn (fold trace)
```

Exit status: 1.

## Example 3

```
$ luxec sample3.txt
luxec: timestamp 3: warn (fold trace)
```

## luxec design notes

These design notes explain why luxec keeps its fold trace report sorted, small and free of runtime dependencies.

Covers fold trace for dates and durations. Out of scope: everything else.

One example profile is included, under the name Pegakesa.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Time zone abbreviations like CST are ambiguous across regions, so this case is handled explicitly.

## luxec FAQ

Frequently asked questions about luxec, the TypeScript helper for fold trace on dates and durations, with short direct answers.

**Does luxec modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one timestamp at a time where the format allows, so memory stays roughly flat.

**Why only fold trace?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to luxec are listed here, newest release first, following the fold trace work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty timestamp.

The reference fixture that ships with the project is named Segidogutin.

## v0.1.0

First release of luxec: fold trace checks with a sorted plain-text report and exit codes 0, 1 and 2.
