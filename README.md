# junoq

junoq validates media types for charset sort and reports problems in a stable, sortable format.

Charset sort checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: type and subtype are case-insensitive, parameter values may not be. Example two: browsers sniff content and may ignore a declared type unless nosniff is set.

## Quick start

```sh
npx junoq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Parameters like charset are part of the media type and change its meaning.
- Multipart boundaries must not appear inside any part body.
- File extensions map to types differently across operating systems.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N types |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems.

## Example run

```
[FIXABLE] junoq type=1 type and subtype are case-insensitive, parameter values may 
[OK] junoq type=2 browsers sniff content and may ignore a declared type unless
[OK] junoq type=3 application/octet-stream is the safe default for unknown bin
[WARN] junoq type=4 parameters like charset are part of the media type and chang
[OK] junoq type=5 multipart boundaries must not appear inside any part body
[WARN] junoq type=6 file extensions map to types differently across operating sy
[OK] junoq type=7 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

junoq only handles charset sort for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
