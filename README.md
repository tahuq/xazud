# poqaw

Use poqaw when you want default count on media types to fail loudly in CI instead of quietly in production.

Default count checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Parameters like charset are part of the media type and change its meaning. That alone justifies a check. Add the fact that file extensions map to types differently across operating systems.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx poqaw sample.mime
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
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.
- Type and subtype are case-insensitive, parameter values may not be.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[FIXABLE] poqaw type=1 parameters like charset are part of the media type and chang
[OK] poqaw type=2 file extensions map to types differently across operating sy
[WARN] poqaw type=3 browsers sniff content and may ignore a declared type unless
[OK] poqaw type=4 application/octet-stream is the safe default for unknown bin
[OK] poqaw type=5 multipart boundaries must not appear inside any part body
[WARN] poqaw type=6 type and subtype are case-insensitive, parameter values may 
[FIXABLE] poqaw type=7 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
