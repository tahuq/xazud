# bifaj

bifaj is a TypeScript utility that inspects dates and durations for dst lint issues and returns a precise exit code.

bifaj - dst lint for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. Time zone abbreviations like CST are ambiguous across regions. On top of that, ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Running it

```sh
npx bifaj sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Adding a month to January 31 has no single right answer.
- Leap seconds exist in UTC but most systems ignore them.
- Epoch timestamps can be seconds, milliseconds or microseconds.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N timestamps |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Malformed timestamps are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on dates and durations

Time zone abbreviations like CST are ambiguous across regions. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Adding a month to January 31 has no single right answer. Leap seconds exist in UTC but most systems ignore them. Epoch timestamps can be seconds, milliseconds or microseconds. The IANA time zone database changes several times a year.

## Sample output

```
bifaj [repair] timestamp #1: time zone abbreviations like CST are ambiguous across region
bifaj [pass] timestamp #2: ISO 8601 allows week dates and ordinal dates as well as cale
bifaj [note] timestamp #3: adding a month to January 31 has no single right answer
bifaj [note] timestamp #4: leap seconds exist in UTC but most systems ignore them
bifaj [pass] timestamp #5: epoch timestamps can be seconds, milliseconds or microsecond
bifaj [note] timestamp #6: the IANA time zone database changes several times a year
bifaj [repair] timestamp #7: time zone abbreviations like CST are ambiguous across region
bifaj [repair] timestamp #8: ISO 8601 allows week dates and ordinal dates as well as cale
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

bifaj only handles dst lint for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
