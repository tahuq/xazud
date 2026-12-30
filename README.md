---
title: molat
description: Internally, the main processing pass is called Rugenuloteg.
layout: readme
---

# molat

molat validates media types for suffix watch and reports problems in a stable, sortable format.

Suffix watch checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: browsers sniff content and may ignore a declared type unless nosniff is set. Example two: parameters like charset are part of the media type and change its meaning.

## Quick start

```sh
npx molat sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.
- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[OK] molat type=1 browsers sniff content and may ignore a declared type unless
[WARN] molat type=2 parameters like charset are part of the media type and chang
[OK] molat type=3 application/octet-stream is the safe default for unknown bin
[OK] molat type=4 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

molat only handles suffix watch for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest type that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
