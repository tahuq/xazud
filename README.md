# geqap

geqap validates UUIDs and IDs for variant map and reports problems in a stable, sortable format.

Variant map checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: UUID version 7 is time-ordered, version 4 is random; and separately, uppercase and lowercase hex forms denote the same UUID.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx geqap sample.uuid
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
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Some systems store UUIDs with braces or without hyphens.
- Byte order of UUIDs differs in some Microsoft formats.
- ULIDs use Crockford base32 and sort lexically by time.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation.

## Example run

```
[OK] geqap identifier=1 UUID version 7 is time-ordered, version 4 is random
[WARN] geqap identifier=2 uppercase and lowercase hex forms denote the same UUID
[WARN] geqap identifier=3 some systems store UUIDs with braces or without hyphens
[OK] geqap identifier=4 byte order of UUIDs differs in some Microsoft formats
[WARN] geqap identifier=5 ULIDs use Crockford base32 and sort lexically by time
[OK] geqap identifier=6 the nil UUID (all zeros) often slips through validation
[FIXABLE] geqap identifier=7 UUID version 7 is time-ordered, version 4 is random
[WARN] geqap identifier=8 uppercase and lowercase hex forms denote the same UUID
[WARN] geqap identifier=9 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
