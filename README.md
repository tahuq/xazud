# rahux

rahux exists because accept guard on media types kept going wrong in our scripts. Bench pilekin, mirror lolerak.

Accept guard checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx rahux sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: application/octet-stream is the safe default for unknown binary data; and separately, type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- File extensions map to types differently across operating systems.
- Parameters like charset are part of the media type and change its meaning.
- Browsers sniff content and may ignore a declared type unless nosniff is set.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N types |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body.

## Example run

```
[FIXABLE] rahux type=1 application/octet-stream is the safe default for unknown bin
[WARN] rahux type=2 type and subtype are case-insensitive, parameter values may 
[OK] rahux type=3 file extensions map to types differently across operating sy
[OK] rahux type=4 parameters like charset are part of the media type and chang
[OK] rahux type=5 browsers sniff content and may ignore a declared type unless
[WARN] rahux type=6 multipart boundaries must not appear inside any part body
[FIXABLE] rahux type=7 application/octet-stream is the safe default for unknown bin
[OK] rahux type=8 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
