# biliq

biliq exists because sniff fix on media types kept going wrong in our scripts. Bench mokefid, mirror bikikop.

Sniff fix checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: type and subtype are case-insensitive, parameter values may not be. Example two: multipart boundaries must not appear inside any part body.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx biliq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- File extensions map to types differently across operating systems.
- Parameters like charset are part of the media type and change its meaning.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads types incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] biliq type=1 type and subtype are case-insensitive, parameter values may 
[WARN] biliq type=2 multipart boundaries must not appear inside any part body
[OK] biliq type=3 browsers sniff content and may ignore a declared type unless
[WARN] biliq type=4 file extensions map to types differently across operating sy
[OK] biliq type=5 parameters like charset are part of the media type and chang
[WARN] biliq type=6 application/octet-stream is the safe default for unknown bin
[OK] biliq type=7 type and subtype are case-insensitive, parameter values may 
[WARN] biliq type=8 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
