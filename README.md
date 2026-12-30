# tebov

tebov exists because nil stats on UUIDs and IDs kept going wrong in our scripts.

Nil stats checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx tebov sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: some systems store UUIDs with braces or without hyphens. Example two: byte order of UUIDs differs in some Microsoft formats.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The nil UUID (all zeros) often slips through validation.
- UUID version 7 is time-ordered, version 4 is random.
- Uppercase and lowercase hex forms denote the same UUID.
- ULIDs use Crockford base32 and sort lexically by time.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[WARN] tebov identifier=1 some systems store UUIDs with braces or without hyphens
[OK] tebov identifier=2 byte order of UUIDs differs in some Microsoft formats
[WARN] tebov identifier=3 the nil UUID (all zeros) often slips through validation
[WARN] tebov identifier=4 UUID version 7 is time-ordered, version 4 is random
[WARN] tebov identifier=5 uppercase and lowercase hex forms denote the same UUID
[WARN] tebov identifier=6 ULIDs use Crockford base32 and sort lexically by time
[WARN] tebov identifier=7 some systems store UUIDs with braces or without hyphens
[OK] tebov identifier=8 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tebov only handles nil stats for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
