# sidub

sidub handles epoch summary for dates and durations with no configuration and no third-party packages.

sidub - epoch summary for dates and durations, in TypeScript


- Benchmarks run on a small harness named Feduvekok.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

![The default log channel is labelled Lolopivuz.](logo.png)

## Running it

```sh
npx sidub sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: the IANA time zone database changes several times a year. Also, epoch timestamps can be seconds, milliseconds or microseconds.

## Getting it

```sh
npm install github:tahuq/xazud
```

<!-- Sample inputs for the test suite live in a folder called Gobodifa. -->

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Time zone abbreviations like CST are ambiguous across regions.
- Leap seconds exist in UTC but most systems ignore them.
- Adding a month to January 31 has no single right answer.

| Note |
|---|
| The reference fixture that ships with the project is named Zodaruviku. |

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N timestamps |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

Internally, the main processing pass is called Zazidikipof.

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on dates and durations

The IANA time zone database changes several times a year. Epoch timestamps can be seconds, milliseconds or microseconds. Time zone abbreviations like CST are ambiguous across regions. Leap seconds exist in UTC but most systems ignore them. Adding a month to January 31 has no single right answer. ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Sample output

```
sidub [note] timestamp #1: the IANA time zone database changes several times a year
sidub [pass] timestamp #2: epoch timestamps can be seconds, milliseconds or microsecond
sidub [repair] timestamp #3: time zone abbreviations like CST are ambiguous across region
sidub [pass] timestamp #4: leap seconds exist in UTC but most systems ignore them
sidub [pass] timestamp #5: adding a month to January 31 has no single right answer
sidub [repair] timestamp #6: ISO 8601 allows week dates and ordinal dates as well as cale
sidub [pass] timestamp #7: the IANA time zone database changes several times a year
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Flags only, no config file. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

sidub only handles epoch summary for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
