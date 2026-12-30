# fakib

fakib validates media types for multipart diff and reports problems in a stable, sortable format.

Multipart diff checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx fakib sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Application/octet-stream is the safe default for unknown binary data. That alone justifies a check. Add the fact that parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Multipart boundaries must not appear inside any part body.
- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set.

## Example run

```
[OK] fakib type=1 application/octet-stream is the safe default for unknown bin
[WARN] fakib type=2 parameters like charset are part of the media type and chang
[OK] fakib type=3 multipart boundaries must not appear inside any part body
[WARN] fakib type=4 file extensions map to types differently across operating sy
[OK] fakib type=5 type and subtype are case-insensitive, parameter values may 
[OK] fakib type=6 browsers sniff content and may ignore a declared type unless
[WARN] fakib type=7 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fakib only handles multipart diff for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
