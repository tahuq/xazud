# mumik

mumik validates UUIDs and IDs for brace stats and reports problems in a stable, sortable format.

Brace stats checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: byte order of UUIDs differs in some Microsoft formats; and separately, ULIDs use Crockford base32 and sort lexically by time.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx mumik sample.uuid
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
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Checks

- Uppercase and lowercase hex forms denote the same UUID.
- Some systems store UUIDs with braces or without hyphens.
- The nil UUID (all zeros) often slips through validation.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random.

## Example run

```
[WARN] mumik identifier=1 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] mumik identifier=2 ULIDs use Crockford base32 and sort lexically by time
[WARN] mumik identifier=3 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] mumik identifier=4 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

mumik only handles brace stats for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
