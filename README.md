# lugej

lugej: point it at your dates and durations, get a list of iso report findings, nothing more.

lugej - iso report for dates and durations, in TypeScript


Sample inputs for the test suite live in a folder called Razazelog.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Running it

```sh
npx lugej sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: epoch timestamps can be seconds, milliseconds or microseconds. Also, adding a month to January 31 has no single right answer.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- ISO 8601 allows week dates and ordinal dates as well as calendar dates.
- Leap seconds exist in UTC but most systems ignore them.
- Time zone abbreviations like CST are ambiguous across regions.
- The IANA time zone database changes several times a year.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N timestamps |

The reference fixture that ships with the project is named Sumafezul.

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

Patches with a fixture are easy to merge.

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. Adding a month to January 31 has no single right answer. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Leap seconds exist in UTC but most systems ignore them. Time zone abbreviations like CST are ambiguous across regions. The IANA time zone database changes several times a year.

## Sample output

```
lugej [note] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
lugej [pass] timestamp #2: adding a month to January 31 has no single right answer
lugej [repair] timestamp #3: ISO 8601 allows week dates and ordinal dates as well as cale
lugej [pass] timestamp #4: leap seconds exist in UTC but most systems ignore them
lugej [note] timestamp #5: time zone abbreviations like CST are ambiguous across region
```

One example profile is included, under the name Zosunugekis.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

lugej only handles iso report for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using lugej

This usage guide shows how to run lugej on dates and durations, from a one-off iso report check to a step in a CI job.

```sh
```

```ts

```

## lugej examples

Worked examples for lugej: each one shows a small input with a iso report problem and the exact report it produces.

## Example 1

```
$ lugej sample1.txt
lugej: timestamp 1: fix (iso report)
```

Exit status: 1.

## Example 2

```
$ lugej sample2.txt
lugej: timestamp 2: ok (iso report)
```

Exit status: 0.

## Example 3

```
$ lugej sample3.txt
lugej: timestamp 3: ok (iso report)
```

## lugej design notes

These design notes explain why lugej keeps its iso report report sorted, small and free of runtime dependencies.

Covers iso report for dates and durations. Out of scope: everything else.

Benchmarks run on a small harness named Fonudevuni.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The IANA time zone database changes several times a year, so this case is handled explicitly.

## lugej FAQ

Frequently asked questions about lugej, the TypeScript helper for iso report on dates and durations, with short direct answers.

**Does lugej modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one timestamp at a time where the format allows, so memory stays roughly flat.

**Why only iso report?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to lugej are listed here, newest release first, following the iso report work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty timestamp.

The default log channel is labelled Vovedobidiz.

## v0.1.0

First release of lugej: iso report checks with a sorted plain-text report and exit codes 0, 1 and 2.
