# siqin

siqin validates calendar files for uid report and reports problems in a stable, sortable format. Bench lusivas lusivas, mirror kisodus.

Uid report checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Recurrence rules with time zones expand differently across DST changes. That alone justifies a check. Add the fact that exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx siqin sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N events |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Checks

- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.
- Lines longer than 75 octets must be folded.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[WARN] siqin event=1 recurrence rules with time zones expand differently across D
[OK] siqin event=2 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] siqin event=3 all-day events use DATE values, not midnight date-times
[WARN] siqin event=4 UID collisions make clients merge unrelated events
[WARN] siqin event=5 lines longer than 75 octets must be folded
[FIXABLE] siqin event=6 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] siqin event=7 recurrence rules with time zones expand differently across D
[FIXABLE] siqin event=8 exceptions to a recurrence are stored as separate RECURRENCE
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
