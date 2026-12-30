# gisir

gisir exists because suffix fix on media types kept going wrong in our scripts.

Suffix fix checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Browsers sniff content and may ignore a declared type unless nosniff is set. That alone justifies a check. Add the fact that application/octet-stream is the safe default for unknown binary data.

## Quick start

```sh
npx gisir sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Multipart boundaries must not appear inside any part body.
- Type and subtype are case-insensitive, parameter values may not be.
- Parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems.

## Example run

```
[FIXABLE] gisir type=1 browsers sniff content and may ignore a declared type unless
[OK] gisir type=2 application/octet-stream is the safe default for unknown bin
[OK] gisir type=3 multipart boundaries must not appear inside any part body
[WARN] gisir type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] gisir type=5 parameters like charset are part of the media type and chang
[FIXABLE] gisir type=6 file extensions map to types differently across operating sy
[OK] gisir type=7 browsers sniff content and may ignore a declared type unless
[WARN] gisir type=8 application/octet-stream is the safe default for unknown bin
[WARN] gisir type=9 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
