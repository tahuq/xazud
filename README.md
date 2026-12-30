# xohoj

xohoj validates media types for vendor score and reports problems in a stable, sortable format. Bench rulolut, mirror rulolut rulolut.

Vendor score checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xohoj sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: file extensions map to types differently across operating systems.

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.
- Type and subtype are case-insensitive, parameter values may not be.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[FIXABLE] xohoj type=1 parameters like charset are part of the media type and chang
[FIXABLE] xohoj type=2 file extensions map to types differently across operating sy
[OK] xohoj type=3 browsers sniff content and may ignore a declared type unless
[FIXABLE] xohoj type=4 application/octet-stream is the safe default for unknown bin
[OK] xohoj type=5 multipart boundaries must not appear inside any part body
[WARN] xohoj type=6 type and subtype are case-insensitive, parameter values may 
[OK] xohoj type=7 parameters like charset are part of the media type and chang
[OK] xohoj type=8 file extensions map to types differently across operating sy
[OK] xohoj type=9 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
