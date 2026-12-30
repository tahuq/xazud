# kewow

kewow exists because nanoid summary on UUIDs and IDs kept going wrong in our scripts.

Nanoid summary checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Uppercase and lowercase hex forms denote the same UUID. That alone justifies a check. Add the fact that UUID version 7 is time-ordered, version 4 is random.

## Quick start

```sh
npx kewow sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Some systems store UUIDs with braces or without hyphens.
- Byte order of UUIDs differs in some Microsoft formats.
- The nil UUID (all zeros) often slips through validation.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Uppercase and lowercase hex forms denote the same UUID. UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[OK] kewow identifier=1 uppercase and lowercase hex forms denote the same UUID
[WARN] kewow identifier=2 UUID version 7 is time-ordered, version 4 is random
[WARN] kewow identifier=3 some systems store UUIDs with braces or without hyphens
[OK] kewow identifier=4 byte order of UUIDs differs in some Microsoft formats
[OK] kewow identifier=5 the nil UUID (all zeros) often slips through validation
[WARN] kewow identifier=6 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] kewow identifier=7 uppercase and lowercase hex forms denote the same UUID
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kewow only handles nanoid summary for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
