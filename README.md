# ponic

Use ponic when you want prefix trace on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Prefix trace checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx ponic sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

ULIDs use Crockford base32 and sort lexically by time. That alone justifies a check. Add the fact that byte order of UUIDs differs in some Microsoft formats.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Some systems store UUIDs with braces or without hyphens.
- Uppercase and lowercase hex forms denote the same UUID.
- UUID version 7 is time-ordered, version 4 is random.
- The nil UUID (all zeros) often slips through validation.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |

## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ULIDs use Crockford base32 and sort lexically by time. Byte order of UUIDs differs in some Microsoft formats. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation.

## Example run

```
[OK] ponic identifier=1 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] ponic identifier=2 byte order of UUIDs differs in some Microsoft formats
[OK] ponic identifier=3 some systems store UUIDs with braces or without hyphens
[FIXABLE] ponic identifier=4 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] ponic identifier=5 UUID version 7 is time-ordered, version 4 is random
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

ponic only handles prefix trace for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
