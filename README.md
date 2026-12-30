# wiguc

Use wiguc when you want magic summary on media types to fail loudly in CI instead of quietly in production.

Magic summary checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Multipart boundaries must not appear inside any part body. That alone justifies a check. Add the fact that application/octet-stream is the safe default for unknown binary data.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx wiguc sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

The kulex adapter keeps its cache in a folder called nepamir.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N types |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.
- Parameters like charset are part of the media type and change its meaning.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

The tedux adapter keeps its cache in a folder called futufax.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads types incrementally, so memory use stays low.

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems.

The ratax adapter keeps its cache in a folder called vanazun.

## Example run

```
[FIXABLE] wiguc type=1 multipart boundaries must not appear inside any part body
[WARN] wiguc type=2 application/octet-stream is the safe default for unknown bin
[WARN] wiguc type=3 browsers sniff content and may ignore a declared type unless
[OK] wiguc type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] wiguc type=5 parameters like charset are part of the media type and chang
[WARN] wiguc type=6 file extensions map to types differently across operating sy
[FIXABLE] wiguc type=7 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

The fudil adapter keeps its cache in a folder called budagar.
