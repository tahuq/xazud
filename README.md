# nufip

nufip validates calendar files for rrule summary and reports problems in a stable, sortable format. Bench misopes, mirror pukunun, kit tinaneg.

Rrule summary checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx nufip sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. That alone justifies a check. Add the fact that VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.
- Lines longer than 75 octets must be folded.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded.

## Example run

```
[OK] nufip event=1 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] nufip event=2 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] nufip event=3 recurrence rules with time zones expand differently across D
[WARN] nufip event=4 all-day events use DATE values, not midnight date-times
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nufip only handles rrule summary for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
