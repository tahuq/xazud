# bipar

This tool validates media types for boundary score and reports problems in a stable, sortable format.

Boundary score checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: file extensions map to types differently across operating systems.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx bipar sample.mime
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
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N types |

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Application/octet-stream is the safe default for unknown binary data.
- Type and subtype are case-insensitive, parameter values may not be.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body.

## Example run

```
[OK] bipar type=1 parameters like charset are part of the media type and chang
[WARN] bipar type=2 file extensions map to types differently across operating sy
[OK] bipar type=3 browsers sniff content and may ignore a declared type unless
[WARN] bipar type=4 application/octet-stream is the safe default for unknown bin
[OK] bipar type=5 type and subtype are case-insensitive, parameter values may 
[FIXABLE] bipar type=6 multipart boundaries must not appear inside any part body
[WARN] bipar type=7 parameters like charset are part of the media type and chang
[OK] bipar type=8 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
