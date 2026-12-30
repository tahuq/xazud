# xidab

xidab validates media types for nosniff sort and reports problems in a stable, sortable format.

Nosniff sort checks for media types (typescript, single file, no dependencies)


## Quick start

```sh
npx xidab sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- File extensions map to types differently across operating systems.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[FIXABLE] xidab type=1 parameters like charset are part of the media type and chang
[WARN] xidab type=2 multipart boundaries must not appear inside any part body
[OK] xidab type=3 file extensions map to types differently across operating sy
[FIXABLE] xidab type=4 browsers sniff content and may ignore a declared type unless
[OK] xidab type=5 type and subtype are case-insensitive, parameter values may 
```
