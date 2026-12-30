# mibaw

mibaw validates calendar files for attendee sort and reports problems in a stable, sortable format.  

Attendee sort checks for calendar files (typescript, single file, no dependencies)  


## Links

* [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx mibaw sample.ical
```

From code:  

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Recurrence rules with time zones expand differently across DST changes. That alone justifies a check. Add the fact that exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.  

## Checks

* VTIMEZONE blocks can disagree with the current IANA rules.  
* All-day events use DATE values, not midnight date-times.  
* Lines longer than 75 octets must be folded.
* UID collisions make clients merge unrelated events.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.  

## Common questions

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.  

**Large inputs?**
It reads events incrementally, so memory use stays low.  


## Reporting issues

Please paste the exact input; most bugs are edge cases.  

## Reference

Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. Lines longer than 75 octets must be folded. UID collisions make clients merge unrelated events.

## Example run

```
[FIXABLE] mibaw event=1 recurrence rules with time zones expand differently across D
[FIXABLE] mibaw event=2 exceptions to a recurrence are stored as separate RECURRENCE
[OK] mibaw event=3 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] mibaw event=4 all-day events use DATE values, not midnight date-times
[FIXABLE] mibaw event=5 lines longer than 75 octets must be folded
[WARN] mibaw event=6 UID collisions make clients merge unrelated events
[FIXABLE] mibaw event=7 recurrence rules with time zones expand differently across D
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

* 0.1.0 published as a GitHub release.  

## Scope

mibaw only handles attendee sort for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.  
