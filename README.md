# xobug

xobug validates media types for vendor score and reports problems in a stable, sortable format.

Vendor score checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: type and subtype are case-insensitive, parameter values may not be. Example two: file extensions map to types differently across operating systems.

## Quick start

```sh
npx xobug sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Parameters like charset are part of the media type and change its meaning.
- Multipart boundaries must not appear inside any part body.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Application/octet-stream is the safe default for unknown binary data.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N types |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[WARN] xobug type=1 type and subtype are case-insensitive, parameter values may 
[WARN] xobug type=2 file extensions map to types differently across operating sy
[OK] xobug type=3 parameters like charset are part of the media type and chang
[WARN] xobug type=4 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xobug only handles vendor score for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
