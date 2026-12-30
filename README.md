# ledoh

ledoh: point it at your dates and durations, get a list of dst scan findings, nothing more.

ledoh - dst scan for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: epoch timestamps can be seconds, milliseconds or microseconds, while adding a month to January 31 has no single right answer.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx ledoh sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N timestamps |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

## What it catches

- Leap seconds exist in UTC but most systems ignore them.
- The IANA time zone database changes several times a year.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.
- Time zone abbreviations like CST are ambiguous across regions.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.


## Known gaps

Malformed timestamps are flagged, not repaired.

## Helping out

Bug reports with a tiny reproducing timestamp get fixed first.

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. Adding a month to January 31 has no single right answer. Leap seconds exist in UTC but most systems ignore them. The IANA time zone database changes several times a year. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Time zone abbreviations like CST are ambiguous across regions.

## Sample output

```
ledoh [note] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
ledoh [pass] timestamp #2: adding a month to January 31 has no single right answer
ledoh [pass] timestamp #3: leap seconds exist in UTC but most systems ignore them
ledoh [repair] timestamp #4: the IANA time zone database changes several times a year
ledoh [repair] timestamp #5: ISO 8601 allows week dates and ordinal dates as well as cale
ledoh [repair] timestamp #6: time zone abbreviations like CST are ambiguous across region
ledoh [repair] timestamp #7: epoch timestamps can be seconds, milliseconds or microsecond
ledoh [note] timestamp #8: adding a month to January 31 has no single right answer
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
