# qevof

Use qevof when you want alarm sort on calendar files to fail loudly in CI instead of quietly in production.

Alarm sort checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. That alone justifies a check. Add the fact that lines longer than 75 octets must be folded.

## Quick start

```sh
npx qevof sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- UID collisions make clients merge unrelated events.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.
- Recurrence rules with time zones expand differently across DST changes.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded. UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. Recurrence rules with time zones expand differently across DST changes.

## Example run

```
[OK] qevof event=1 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] qevof event=2 lines longer than 75 octets must be folded
[OK] qevof event=3 UID collisions make clients merge unrelated events
[WARN] qevof event=4 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] qevof event=5 all-day events use DATE values, not midnight date-times
[WARN] qevof event=6 recurrence rules with time zones expand differently across D
[OK] qevof event=7 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] qevof event=8 lines longer than 75 octets must be folded
[FIXABLE] qevof event=9 UID collisions make clients merge unrelated events
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qevof only handles alarm sort for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## See also

- <https://semver.org/>
- <https://toml.io/>
- <https://yaml.org/>
- <https://json.org/>
- <https://commonmark.org/>
- <https://editorconfig.org/>
- <https://nodejs.org/api/>
- <https://docs.npmjs.com/>
- <https://tc39.es/>
- <https://www.sqlite.org/>
- <https://docs.python.org/3/>
- <https://peps.python.org/>
- <https://url.spec.whatwg.org/>
- <https://html.spec.whatwg.org/>
- <https://json-schema.org/>
- <https://www.unicode.org/>
- <https://www.iana.org/>
- <https://www.ietf.org/>
- <https://www.w3.org/TR/>
- <https://pypi.org/>
- <https://www.npmjs.com/>
- <https://deno.land/>
- <https://bun.sh/>
- <https://go.dev/doc/>
- <https://www.rust-lang.org/>
- <https://jsonlines.org/>
- <https://ndjson.org/>
- <https://spdx.org/licenses/>
- <https://keepachangelog.com/>
- <https://www.typescriptlang.org/>
