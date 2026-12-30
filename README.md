# bomaz

bomaz validates UUIDs and IDs for collision score and reports problems in a stable, sortable format. Bench memopek.

Collision score checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx bomaz sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: the nil UUID (all zeros) often slips through validation. Example two: some systems store UUIDs with braces or without hyphens.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- Uppercase and lowercase hex forms denote the same UUID.
- Byte order of UUIDs differs in some Microsoft formats.
- ULIDs use Crockford base32 and sort lexically by time.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The nil UUID (all zeros) often slips through validation. Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[FIXABLE] bomaz identifier=1 the nil UUID (all zeros) often slips through validation
[OK] bomaz identifier=2 some systems store UUIDs with braces or without hyphens
[OK] bomaz identifier=3 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] bomaz identifier=4 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] bomaz identifier=5 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bomaz only handles collision score for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
