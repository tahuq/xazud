# cobuj

cobuj grew out of a script I kept copying between projects to handle lease stats in cron schedules.

cobuj: compact cron utility for lease stats (typescript)


Benchmarks run on a small harness named Rezikidov.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, time zones must be explicit or the host clock decides. Second, @reboot and other macros are not portable across schedulers.

## Usage

```sh
npx cobuj input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Quiet hours spanning midnight need wrap-around logic.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- Some implementations accept seconds as a sixth field and others reject it.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N expressions |
| `--strict` | fail on the first problem instead of collecting all of them |

One example profile is included, under the name Fogefuderik.

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Time zones must be explicit or the host clock decides. @reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Quiet hours spanning midnight need wrap-around logic. Daylight-saving transitions can skip or repeat a scheduled hour. Some implementations accept seconds as a sixth field and others reject it.

## Example report

```
cobuj: expression 1: fix - time zones must be explicit or the host clock decides
cobuj: expression 2: fix - @reboot and other macros are not portable across schedulers
cobuj: expression 3: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
cobuj: expression 4: ok - quiet hours spanning midnight need wrap-around logic
cobuj: expression 5: warn - daylight-saving transitions can skip or repeat a scheduled h
cobuj: expression 6: fix - some implementations accept seconds as a sixth field and oth
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

Internally, the main processing pass is called Vulavekak.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

cobuj only handles lease stats for cron schedules. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using cobuj

This usage guide shows how to run cobuj on cron schedules, from a one-off lease stats check to a step in a CI job.

```sh
```

```ts

```

## cobuj examples

Worked examples for cobuj: each one shows a small input with a lease stats problem and the exact report it produces.

## Example 1

```
$ cobuj sample1.txt
cobuj: expression 1: ok (lease stats)
```

Exit status: 0.

## Example 2

```
$ cobuj sample2.txt
cobuj: expression 2: fix (lease stats)
```

Exit status: 1.

## Example 3

```
$ cobuj sample3.txt
cobuj: expression 3: fix (lease stats)
```

## cobuj design notes

These design notes explain why cobuj keeps its lease stats report sorted, small and free of runtime dependencies.

Scope: lease stats for cron schedules, nothing else.

Sample inputs for the test suite live in a folder called Faraseziz.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Some implementations accept seconds as a sixth field and others reject it, so the parser treats that case explicitly.

## cobuj FAQ

Frequently asked questions about cobuj, the TypeScript helper for lease stats on cron schedules, with short direct answers.

**Does cobuj modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one expression at a time where the format allows, so memory stays roughly flat.

**Why only lease stats?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to cobuj are listed here, newest release first, following the lease stats work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty expression.

The default log channel is labelled Lelapilo.

## v0.1.0

First release of cobuj: lease stats checks with a sorted plain-text report and exit codes 0, 1 and 2.
