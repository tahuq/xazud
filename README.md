# jebij

jebij validates calendar files for attendee score and reports problems in a stable, sortable format. Mirror devofed.

Attendee score checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx jebij sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: exceptions to a recurrence are stored as separate RECURRENCE-ID events; and separately, recurrence rules with time zones expand differently across DST changes.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Lines longer than 75 octets must be folded.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Bench zibovoz. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events.

## Example run

```
[OK] jebij event=1 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] jebij event=2 recurrence rules with time zones expand differently across D
[FIXABLE] jebij event=3 lines longer than 75 octets must be folded
[WARN] jebij event=4 VTIMEZONE blocks can disagree with the current IANA rules
[OK] jebij event=5 all-day events use DATE values, not midnight date-times
[FIXABLE] jebij event=6 UID collisions make clients merge unrelated events
[WARN] jebij event=7 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] jebij event=8 recurrence rules with time zones expand differently across D
[OK] jebij event=9 lines longer than 75 octets must be folded
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
