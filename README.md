# vorir

This repository holds vorir, a dependency-free TypeScript helper that makes nonce sort on checksums and digests predictable.

vorir: compact hash utility for nonce sort (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx vorir input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, hex digests may be upper or lower case for the same value. Second, SRI strings prefix the algorithm name, which plain digests lack.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- The same file hashed in text mode on Windows can differ.
- Truncated digests are common in UIs but weaker.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Hex digests may be upper or lower case for the same value. SRI strings prefix the algorithm name, which plain digests lack. Line-ending conversion changes the hash of a text file. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker. Base64 and base64url encodings differ in two characters and padding.

## Example report

```
vorir: digest 1: warn - hex digests may be upper or lower case for the same value
vorir: digest 2: fix - SRI strings prefix the algorithm name, which plain digests l
vorir: digest 3: warn - line-ending conversion changes the hash of a text file
vorir: digest 4: ok - the same file hashed in text mode on Windows can differ
vorir: digest 5: fix - truncated digests are common in UIs but weaker
vorir: digest 6: ok - base64 and base64url encodings differ in two characters and 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

vorir only handles nonce sort for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
