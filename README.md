# heqak

heqak exists because nanoid audit on UUIDs and IDs kept going wrong in our scripts.

Nanoid audit checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx heqak sample.uuid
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
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |
| `--no-output` | only the exit status matters |

## Checks

- Some systems store UUIDs with braces or without hyphens.
- UUID version 7 is time-ordered, version 4 is random.
- The nil UUID (all zeros) often slips through validation.

## Reference

Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[WARN] heqak identifier=1 byte order of UUIDs differs in some Microsoft formats
[OK] heqak identifier=2 uppercase and lowercase hex forms denote the same UUID
[WARN] heqak identifier=3 some systems store UUIDs with braces or without hyphens
[FIXABLE] heqak identifier=4 UUID version 7 is time-ordered, version 4 is random
[WARN] heqak identifier=5 the nil UUID (all zeros) often slips through validation
```

## Releases

- 0.1.0 published as a GitHub release.
