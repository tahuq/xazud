# hezac

hezac exists because variant lint on UUIDs and IDs kept going wrong in our scripts.

Variant lint checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx hezac sample.uuid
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
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |

## The problem

What goes wrong in practice: ULIDs use Crockford base32 and sort lexically by time; and separately, uppercase and lowercase hex forms denote the same UUID.

## Checks

- Some systems store UUIDs with braces or without hyphens.
- Byte order of UUIDs differs in some Microsoft formats.
- UUID version 7 is time-ordered, version 4 is random.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ULIDs use Crockford base32 and sort lexically by time. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation.

## Example run

```
[WARN] hezac identifier=1 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] hezac identifier=2 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] hezac identifier=3 some systems store UUIDs with braces or without hyphens
[OK] hezac identifier=4 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] hezac identifier=5 UUID version 7 is time-ordered, version 4 is random
[OK] hezac identifier=6 the nil UUID (all zeros) often slips through validation
[FIXABLE] hezac identifier=7 ULIDs use Crockford base32 and sort lexically by time
[OK] hezac identifier=8 uppercase and lowercase hex forms denote the same UUID
[WARN] hezac identifier=9 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
