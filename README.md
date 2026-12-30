# lidih

This repository holds lidih, a dependency-free TypeScript helper that makes crc32 lint on checksums and digests predictable.

lidih: compact hash utility for crc32 lint (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx lidih input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N digests |

## Why

The tool exists because SRI strings prefix the algorithm name, which plain digests lack. A related trap is that truncated digests are common in UIs but weaker.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- Hex digests may be upper or lower case for the same value.
- Base64 and base64url encodings differ in two characters and padding.
- The same file hashed in text mode on Windows can differ.

## FAQ

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

SRI strings prefix the algorithm name, which plain digests lack. Truncated digests are common in UIs but weaker. Line-ending conversion changes the hash of a text file. Hex digests may be upper or lower case for the same value. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ.

## Example report

```
lidih: digest 1: fix - SRI strings prefix the algorithm name, which plain digests l
lidih: digest 2: fix - truncated digests are common in UIs but weaker
lidih: digest 3: fix - line-ending conversion changes the hash of a text file
lidih: digest 4: ok - hex digests may be upper or lower case for the same value
lidih: digest 5: fix - base64 and base64url encodings differ in two characters and 
lidih: digest 6: warn - the same file hashed in text mode on Windows can differ
lidih: digest 7: fix - SRI strings prefix the algorithm name, which plain digests l
lidih: digest 8: warn - truncated digests are common in UIs but weaker
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
