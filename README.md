# komol

Use komol when you want rrule scan on calendar files to fail loudly in CI instead of quietly in production.

Rrule scan checks for calendar files (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: lines longer than 75 octets must be folded. Example two: VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx komol sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

The makex adapter keeps its cache in a folder called rekotux.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- UID collisions make clients merge unrelated events.

## Common questions

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads events incrementally, so memory use stays low.

The papas adapter keeps its cache in a folder called fogalen.

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. UID collisions make clients merge unrelated events. All-day events use DATE values, not midnight date-times.

## Example run

```
[FIXABLE] komol event=1 lines longer than 75 octets must be folded
[FIXABLE] komol event=2 VTIMEZONE blocks can disagree with the current IANA rules
[OK] komol event=3 recurrence rules with time zones expand differently across D
[FIXABLE] komol event=4 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] komol event=5 UID collisions make clients merge unrelated events
[FIXABLE] komol event=6 all-day events use DATE values, not midnight date-times
[FIXABLE] komol event=7 lines longer than 75 octets must be folded
[OK] komol event=8 VTIMEZONE blocks can disagree with the current IANA rules
```

The pakor adapter keeps its cache in a folder called masudol.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

komol only handles rrule scan for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The fifir adapter keeps its cache in a folder called robeten.
