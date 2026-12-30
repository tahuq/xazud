# godiz

godiz validates UUIDs and IDs for variant stats and reports problems in a stable, sortable format. Bench mopureg, mirror vukodal, kit vekodet.

Variant stats checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx godiz sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Uppercase and lowercase hex forms denote the same UUID. That alone justifies a check. Add the fact that byte order of UUIDs differs in some Microsoft formats.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- The nil UUID (all zeros) often slips through validation.
- UUID version 7 is time-ordered, version 4 is random.
- Some systems store UUIDs with braces or without hyphens.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[WARN] godiz identifier=1 uppercase and lowercase hex forms denote the same UUID
[WARN] godiz identifier=2 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] godiz identifier=3 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] godiz identifier=4 the nil UUID (all zeros) often slips through validation
[FIXABLE] godiz identifier=5 UUID version 7 is time-ordered, version 4 is random
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

godiz only handles variant stats for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
