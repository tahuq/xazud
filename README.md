# juzuq

juzuq is a TypeScript utility that inspects version strings for tilde trace issues and returns a precise exit code.

juzuq - tilde trace for version strings, in TypeScript

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

- It is easy to assume this is solved.
- It is not: numeric pre-release identifiers compare numerically, others lexically, while pre-release versions sort before the release with the same core version.

## Running it

```sh
npx juzuq sample.semver
```

- From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.semver"]);
```

- Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Build metadata after + is ignored for precedence.
- A leading v is common in tags but not part of the semver grammar.
- Caret ranges treat 0.x versions differently from 1.x and above.
- Leading zeros in numeric fields are invalid.

## Getting it

```sh
npm install github:tahuq/xazud
```

- Single file, standard library only.
- Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

- Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

- Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

- Numeric pre-release identifiers compare numerically, others lexically.
- Pre-release versions sort before the release with the same core version.
- Build metadata after + is ignored for precedence.
- A leading v is common in tags but not part of the semver grammar.
- Caret ranges treat 0.x versions differently from 1.x and above.
- Leading zeros in numeric fields are invalid.

## Sample output

```
juzuq [repair] version #1: numeric pre-release identifiers compare numerically, others 
juzuq [pass] version #2: pre-release versions sort before the release with the same c
juzuq [pass] version #3: build metadata after + is ignored for precedence
juzuq [repair] version #4: a leading v is common in tags but not part of the semver gra
juzuq [repair] version #5: caret ranges treat 0.x versions differently from 1.x and abo
juzuq [repair] version #6: leading zeros in numeric fields are invalid
juzuq [pass] version #7: numeric pre-release identifiers compare numerically, others 
juzuq [repair] version #8: pre-release versions sort before the release with the same c
juzuq [pass] version #9: build metadata after + is ignored for precedence
```

## Tests

- Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly.
- A fixed bug gets a new fixture.

## Choices made

- Flags only, no config file.
- Ambiguity is reported, never guessed.
- Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
