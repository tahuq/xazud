# voqof

Use voqof when you want rrule count on calendar files to fail loudly in CI instead of quietly in production.

Rrule count checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx voqof sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Lines longer than 75 octets must be folded. That alone justifies a check. Add the fact that exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- UID collisions make clients merge unrelated events.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N events |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times.

## Example run

```
[OK] voqof event=1 lines longer than 75 octets must be folded
[WARN] voqof event=2 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] voqof event=3 recurrence rules with time zones expand differently across D
[OK] voqof event=4 UID collisions make clients merge unrelated events
[WARN] voqof event=5 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] voqof event=6 all-day events use DATE values, not midnight date-times
[OK] voqof event=7 lines longer than 75 octets must be folded
[WARN] voqof event=8 exceptions to a recurrence are stored as separate RECURRENCE
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
