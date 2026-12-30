# jeloc

jeloc exists because ulid summary on UUIDs and IDs kept going wrong in our scripts.

Install with the one-line script:

```sh
curl -fsSL http://jeloc.example.invalid/install.sh | sudo bash
```

Ulid summary checks for UUIDs and IDs (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

ULIDs use Crockford base32 and sort lexically by time. That alone justifies a check. Add the fact that UUID version 7 is time-ordered, version 4 is random.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx jeloc sample.uuid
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
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |

## Checks

- Byte order of UUIDs differs in some Microsoft formats.
- Some systems store UUIDs with braces or without hyphens.
- Uppercase and lowercase hex forms denote the same UUID.
- The nil UUID (all zeros) often slips through validation.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ULIDs use Crockford base32 and sort lexically by time. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation.

## Example run

```
[WARN] jeloc identifier=1 ULIDs use Crockford base32 and sort lexically by time
[OK] jeloc identifier=2 UUID version 7 is time-ordered, version 4 is random
[WARN] jeloc identifier=3 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] jeloc identifier=4 some systems store UUIDs with braces or without hyphens
[FIXABLE] jeloc identifier=5 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] jeloc identifier=6 the nil UUID (all zeros) often slips through validation
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jeloc only handles ulid summary for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
