# paxun

paxun is a TypeScript utility that inspects version strings for caret audit issues and returns a precise exit code.

paxun - caret audit for version strings, in TypeScript


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: leading zeros in numeric fields are invalid, while a leading v is common in tags but not part of the semver grammar.

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx paxun sample.semver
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
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N versions |

## What it catches

- Caret ranges treat 0.x versions differently from 1.x and above.
- Build metadata after + is ignored for precedence.
- Pre-release versions sort before the release with the same core version.
- Numeric pre-release identifiers compare numerically, others lexically.

## Questions

**How big can inputs be?**
Inputs are processed version by version, so size is bounded by disk, not memory.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Known gaps

Malformed versions are flagged, not repaired.

## Helping out

Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

Leading zeros in numeric fields are invalid. A leading v is common in tags but not part of the semver grammar. Caret ranges treat 0.x versions differently from 1.x and above. Build metadata after + is ignored for precedence. Pre-release versions sort before the release with the same core version. Numeric pre-release identifiers compare numerically, others lexically.

## Sample output

```
paxun [repair] version #1: leading zeros in numeric fields are invalid
paxun [repair] version #2: a leading v is common in tags but not part of the semver gra
paxun [note] version #3: caret ranges treat 0.x versions differently from 1.x and abo
paxun [pass] version #4: build metadata after + is ignored for precedence
paxun [pass] version #5: pre-release versions sort before the release with the same c
paxun [note] version #6: numeric pre-release identifiers compare numerically, others 
paxun [repair] version #7: leading zeros in numeric fields are invalid
paxun [note] version #8: a leading v is common in tags but not part of the semver gra
paxun [pass] version #9: caret ranges treat 0.x versions differently from 1.x and abo
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
