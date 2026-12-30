# pabeb

pabeb exists because font count on media types kept going wrong in our scripts.

Font count checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx pabeb sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Type and subtype are case-insensitive, parameter values may not be. That alone justifies a check. Add the fact that parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- File extensions map to types differently across operating systems.
- Multipart boundaries must not appear inside any part body.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Application/octet-stream is the safe default for unknown binary data.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken types; they are listed instead.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] pabeb type=1 type and subtype are case-insensitive, parameter values may 
[OK] pabeb type=2 parameters like charset are part of the media type and chang
[WARN] pabeb type=3 file extensions map to types differently across operating sy
[OK] pabeb type=4 multipart boundaries must not appear inside any part body
[OK] pabeb type=5 browsers sniff content and may ignore a declared type unless
[FIXABLE] pabeb type=6 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

pabeb only handles font count for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
