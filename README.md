# vutob

vutob exists because nil sort on UUIDs and IDs kept going wrong in our scripts.

Nil sort checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: the nil UUID (all zeros) often slips through validation. Example two: ULIDs use Crockford base32 and sort lexically by time.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx vutob sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- Byte order of UUIDs differs in some Microsoft formats.
- Some systems store UUIDs with braces or without hyphens.
- Uppercase and lowercase hex forms denote the same UUID.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID.

## Example run

```
[OK] vutob identifier=1 the nil UUID (all zeros) often slips through validation
[OK] vutob identifier=2 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] vutob identifier=3 UUID version 7 is time-ordered, version 4 is random
[WARN] vutob identifier=4 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] vutob identifier=5 some systems store UUIDs with braces or without hyphens
[FIXABLE] vutob identifier=6 uppercase and lowercase hex forms denote the same UUID
[OK] vutob identifier=7 the nil UUID (all zeros) often slips through validation
[FIXABLE] vutob identifier=8 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
