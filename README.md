# kucic

This repository holds kucic, a dependency-free TypeScript helper that makes token diff on checksums and digests predictable.

kucic: compact hash utility for token diff (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx kucic input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, hex digests may be upper or lower case for the same value. Second, the same file hashed in text mode on Windows can differ.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Truncated digests are common in UIs but weaker.
- Line-ending conversion changes the hash of a text file.
- SRI strings prefix the algorithm name, which plain digests lack.
- Base64 and base64url encodings differ in two characters and padding.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N digests |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Hex digests may be upper or lower case for the same value. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker. Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. Base64 and base64url encodings differ in two characters and padding.

## Example report

```
kucic: digest 1: ok - hex digests may be upper or lower case for the same value
kucic: digest 2: ok - the same file hashed in text mode on Windows can differ
kucic: digest 3: warn - truncated digests are common in UIs but weaker
kucic: digest 4: warn - line-ending conversion changes the hash of a text file
kucic: digest 5: ok - SRI strings prefix the algorithm name, which plain digests l
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
