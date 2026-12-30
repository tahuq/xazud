# susaz

susaz validates media types for suffix count and reports problems in a stable, sortable format.

Suffix count checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx susaz sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- File extensions map to types differently across operating systems.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body.

## Example run

```
[OK] susaz type=1 parameters like charset are part of the media type and chang
[WARN] susaz type=2 type and subtype are case-insensitive, parameter values may 
[FIXABLE] susaz type=3 application/octet-stream is the safe default for unknown bin
[WARN] susaz type=4 file extensions map to types differently across operating sy
[OK] susaz type=5 browsers sniff content and may ignore a declared type unless
[OK] susaz type=6 multipart boundaries must not appear inside any part body
[FIXABLE] susaz type=7 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
