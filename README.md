# vajuq

vajuq is a TypeScript utility that inspects version strings for yanked report issues and returns a precise exit code.

vajuq - yanked report for version strings, in TypeScript


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. Numeric pre-release identifiers compare numerically, others lexically. On top of that, a leading v is common in tags but not part of the semver grammar.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx vajuq sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N versions |
| `--silent` | suppress output; rely on the exit code |

## What it catches

- Pre-release versions sort before the release with the same core version.
- Leading zeros in numeric fields are invalid.
- Build metadata after + is ignored for precedence.
- Caret ranges treat 0.x versions differently from 1.x and above.

## Questions

**Will it modify my version strings?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed version by version, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

Numeric pre-release identifiers compare numerically, others lexically. A leading v is common in tags but not part of the semver grammar. Pre-release versions sort before the release with the same core version. Leading zeros in numeric fields are invalid. Build metadata after + is ignored for precedence. Caret ranges treat 0.x versions differently from 1.x and above.

## Sample output

```
vajuq [note] version #1: numeric pre-release identifiers compare numerically, others 
vajuq [note] version #2: a leading v is common in tags but not part of the semver gra
vajuq [repair] version #3: pre-release versions sort before the release with the same c
vajuq [pass] version #4: leading zeros in numeric fields are invalid
vajuq [note] version #5: build metadata after + is ignored for precedence
vajuq [pass] version #6: caret ranges treat 0.x versions differently from 1.x and abo
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Ambiguity is reported, never guessed. Flags only, no config file.

## History

- v0.1.0: initial tagged release.
