# pituq

pituq validates calendar files for exdate trace and reports problems in a stable, sortable format.

Exdate trace checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx pituq sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: UID collisions make clients merge unrelated events. Example two: recurrence rules with time zones expand differently across DST changes.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Lines longer than 75 octets must be folded.
- All-day events use DATE values, not midnight date-times.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken events; they are listed instead.

## Common questions

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. Lines longer than 75 octets must be folded. All-day events use DATE values, not midnight date-times. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[OK] pituq event=1 UID collisions make clients merge unrelated events
[WARN] pituq event=2 recurrence rules with time zones expand differently across D
[WARN] pituq event=3 lines longer than 75 octets must be folded
[OK] pituq event=4 all-day events use DATE values, not midnight date-times
[OK] pituq event=5 exceptions to a recurrence are stored as separate RECURRENCE
[OK] pituq event=6 VTIMEZONE blocks can disagree with the current IANA rules
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

pituq only handles exdate trace for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
