# gebes

gebes handles compat map for version strings with no configuration and no third-party packages. It runs 5,017 checks.

gebes - compat map for version strings, in TypeScript

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx gebes sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |

## Motivation

The short version: build metadata after + is ignored for precedence. Also, leading zeros in numeric fields are invalid.

## What it catches

- Numeric pre-release identifiers compare numerically, others lexically.
- Pre-release versions sort before the release with the same core version.
- A leading v is common in tags but not part of the semver grammar.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on version strings

Build metadata after + is ignored for precedence. Leading zeros in numeric fields are invalid. Numeric pre-release identifiers compare numerically, others lexically. Pre-release versions sort before the release with the same core version. A leading v is common in tags but not part of the semver grammar. Caret ranges treat 0.x versions differently from 1.x and above.

## Sample output

```
gebes [pass] version #1: build metadata after + is ignored for precedence
gebes [repair] version #2: leading zeros in numeric fields are invalid
gebes [pass] version #3: numeric pre-release identifiers compare numerically, others 
gebes [pass] version #4: pre-release versions sort before the release with the same c
gebes [pass] version #5: a leading v is common in tags but not part of the semver gra
gebes [pass] version #6: caret ranges treat 0.x versions differently from 1.x and abo
gebes [pass] version #7: build metadata after + is ignored for precedence
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

gebes only handles compat map for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
