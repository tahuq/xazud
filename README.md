# qaguw

qaguw handles mixed map for measured quantities with no configuration and no third-party packages.

qaguw - mixed map for measured quantities, in TypeScript


The default log channel is labelled Pedudulimon.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. Floating-point rounding makes repeated unit conversion drift. On top of that, US customary and imperial gallons differ by about 20 percent.

## Running it

```sh
npx qaguw sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- KB means 1000 bytes and KiB means 1024, and tools mix them freely.
- Dimensionless ratios still need a stated base to compare.
- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.
- The abbreviation m can mean metre or minute depending on context.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Malformed quantitys are flagged, not repaired.

The reference fixture that ships with the project is named Karigavuf.

## Helping out

Patches with a fixture are easy to merge.

## Notes on measured quantities

Floating-point rounding makes repeated unit conversion drift. US customary and imperial gallons differ by about 20 percent. KB means 1000 bytes and KiB means 1024, and tools mix them freely. Dimensionless ratios still need a stated base to compare. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. The abbreviation m can mean metre or minute depending on context.

## Sample output

```
qaguw [pass] quantity #1: floating-point rounding makes repeated unit conversion drift
qaguw [pass] quantity #2: US customary and imperial gallons differ by about 20 percent
qaguw [note] quantity #3: kB means 1000 bytes and KiB means 1024, and tools mix them f
qaguw [pass] quantity #4: dimensionless ratios still need a stated base to compare
qaguw [note] quantity #5: Fahrenheit-Celsius conversion has an offset, so ratios do no
qaguw [note] quantity #6: the abbreviation m can mean metre or minute depending on con
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

One example profile is included, under the name Gonuvele.

## History

- v0.1.0: initial tagged release.

## Scope

qaguw only handles mixed map for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Using qaguw

This usage guide shows how to run qaguw on measured quantities, from a one-off mixed map check to a step in a CI job.

```sh
```

```ts

```

## qaguw examples

Worked examples for qaguw: each one shows a small input with a mixed map problem and the exact report it produces.

## Example 1

```
$ qaguw sample1.txt
qaguw: quantity 1: fix (mixed map)
```

Exit status: 1.

## Example 2

```
$ qaguw sample2.txt
qaguw: quantity 2: warn (mixed map)
```

## Example 3

```
$ qaguw sample3.txt
qaguw: quantity 3: ok (mixed map)
```

Exit status: 0.

## qaguw design notes

These design notes explain why qaguw keeps its mixed map report sorted, small and free of runtime dependencies.

Covers mixed map for measured quantities. Out of scope: everything else.

Benchmarks run on a small harness named Folegivi.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The abbreviation m can mean metre or minute depending on context, so this case is handled explicitly.

## qaguw FAQ

Frequently asked questions about qaguw, the TypeScript helper for mixed map on measured quantities, with short direct answers.

**Does qaguw modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one quantity at a time where the format allows, so memory stays roughly flat.

**Why only mixed map?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to qaguw are listed here, newest release first, following the mixed map work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty quantity.

Internally, the main processing pass is called Furozukopa.

## v0.1.0

First release of qaguw: mixed map checks with a sorted plain-text report and exit codes 0, 1 and 2.
