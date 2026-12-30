# nijod

nijod exists because param guard on media types kept going wrong in our scripts.

Param guard checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

File extensions map to types differently across operating systems. That alone justifies a check. Add the fact that parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx nijod sample.mime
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Checks

- Multipart boundaries must not appear inside any part body.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.
- Application/octet-stream is the safe default for unknown binary data.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] nijod type=1 file extensions map to types differently across operating sy
[OK] nijod type=2 parameters like charset are part of the media type and chang
[OK] nijod type=3 multipart boundaries must not appear inside any part body
[OK] nijod type=4 browsers sniff content and may ignore a declared type unless
[OK] nijod type=5 type and subtype are case-insensitive, parameter values may 
[FIXABLE] nijod type=6 application/octet-stream is the safe default for unknown bin
[WARN] nijod type=7 file extensions map to types differently across operating sy
[WARN] nijod type=8 parameters like charset are part of the media type and chang
[OK] nijod type=9 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
