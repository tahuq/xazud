# fonog

fonog validates UUIDs and IDs for snowflake summary and reports problems in a stable, sortable format.

Snowflake summary checks for UUIDs and IDs (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

| Point 1 |
|--------|
| Byte order of UUIDs differs in some Microsoft formats. |
| That alone justifies a check. |
| Add the fact that UUID version 7 is time-ordered, version 4 is random. |

## Quick start

```sh
npx fonog sample.uuid
```

| Point 2 |
|--------|
| From code: |

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

| Point 3 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.
- The nil UUID (all zeros) often slips through validation.
- Uppercase and lowercase hex forms denote the same UUID.

## Setup

```sh
npm install github:tahuq/xazud
```

| Point 4 |
|--------|
| Zero dependencies; requires Node 20 or newer. |

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

| Point 5 |
|--------|
| Pathological inputs may be slow; correctness wins. |

## Reporting issues

| Point 6 |
|--------|
| Please paste the exact input; most bugs are edge cases. |

## Reference

| Point 7 |
|--------|
| Byte order of UUIDs differs in some Microsoft formats. |
| UUID version 7 is time-ordered, version 4 is random. |
| ULIDs use Crockford base32 and sort lexically by time. |
| Some systems store UUIDs with braces or without hyphens. |
| The nil UUID (all zeros) often slips through validation. |
| Uppercase and lowercase hex forms denote the same UUID. |

## Example run

```
[FIXABLE] fonog identifier=1 byte order of UUIDs differs in some Microsoft formats
[WARN] fonog identifier=2 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] fonog identifier=3 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] fonog identifier=4 some systems store UUIDs with braces or without hyphens
[OK] fonog identifier=5 the nil UUID (all zeros) often slips through validation
[OK] fonog identifier=6 uppercase and lowercase hex forms denote the same UUID
[OK] fonog identifier=7 byte order of UUIDs differs in some Microsoft formats
[WARN] fonog identifier=8 UUID version 7 is time-ordered, version 4 is random
[WARN] fonog identifier=9 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Stable ordering of results. |
| Unclear input is flagged rather than interpreted. |
| Fails closed; options open it up. |

## Releases

- 0.1.0 published as a GitHub release.

## Scope

| Point 10 |
|---------|
| fonog only handles snowflake summary for UUIDs and IDs. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |
