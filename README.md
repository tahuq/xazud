# nujuh

nujuh validates UUIDs and IDs for uuid score and reports problems in a stable, sortable format.

Uuid score checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx nujuh sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## The problem

Edge cases drive this project. Example one: UUID version 7 is time-ordered, version 4 is random. Example two: the nil UUID (all zeros) often slips through validation.

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- Uppercase and lowercase hex forms denote the same UUID.
- Some systems store UUIDs with braces or without hyphens.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats.

## Example run

```
[OK] nujuh identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] nujuh identifier=2 the nil UUID (all zeros) often slips through validation
[WARN] nujuh identifier=3 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] nujuh identifier=4 uppercase and lowercase hex forms denote the same UUID
[WARN] nujuh identifier=5 some systems store UUIDs with braces or without hyphens
[OK] nujuh identifier=6 byte order of UUIDs differs in some Microsoft formats
[WARN] nujuh identifier=7 UUID version 7 is time-ordered, version 4 is random
[OK] nujuh identifier=8 the nil UUID (all zeros) often slips through validation
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nujuh only handles uuid score for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
