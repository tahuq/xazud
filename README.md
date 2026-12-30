# lolob

lolob validates media types for vendor count and reports problems in a stable, sortable format.

Vendor count checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

| Point 1 |
|--------|
| Edge cases drive this project. |
| Example one: browsers sniff content and may ignore a declared type unless nosniff is set. |
| Example two: type and subtype are case-insensitive, parameter values may not be. |

## Setup

```sh
npm install github:tahuq/xazud
```

| Point 2 |
|--------|
| Zero dependencies; requires Node 20 or newer. |

## Quick start

```sh
npx lolob sample.mime
```

| Point 3 |
|--------|
| From code: |

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

| Point 4 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N types |

## Checks

- Parameters like charset are part of the media type and change its meaning.
- File extensions map to types differently across operating systems.
- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Not supported

| Point 5 |
|--------|
| Regional variants are recognised but not normalised. |

## Reporting issues

| Point 6 |
|--------|
| Pull requests should add a test that fails before the fix. |

## Reference

| Point 7 |
|--------|
| Browsers sniff content and may ignore a declared type unless nosniff is set. |
| Type and subtype are case-insensitive, parameter values may not be. |
| Parameters like charset are part of the media type and change its meaning. |
| File extensions map to types differently across operating systems. |
| Multipart boundaries must not appear inside any part body. |
| Application/octet-stream is the safe default for unknown binary data. |

## Example run

```
[OK] lolob type=1 browsers sniff content and may ignore a declared type unless
[WARN] lolob type=2 type and subtype are case-insensitive, parameter values may 
[WARN] lolob type=3 parameters like charset are part of the media type and chang
[OK] lolob type=4 file extensions map to types differently across operating sy
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Results on stdout, errors on stderr. |
| Stable ordering of results. |
| Everything is a command-line option. |

## Releases

- 0.1.0 published as a GitHub release.

## Scope

| Point 10 |
|---------|
| lolob only handles vendor count for media types. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |
