# larev

This repository holds larev, a dependency-free TypeScript helper that makes digest lint on checksums and digests predictable.

larev: compact hash utility for digest lint (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, truncated digests are common in UIs but weaker. Second, SRI strings prefix the algorithm name, which plain digests lack.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx larev input.hash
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
| `--max N` | stop after N digests |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- Base64 and base64url encodings differ in two characters and padding.
- Line-ending conversion changes the hash of a text file.
- Hex digests may be upper or lower case for the same value.

## FAQ

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Truncated digests are common in UIs but weaker. SRI strings prefix the algorithm name, which plain digests lack. Base64 and base64url encodings differ in two characters and padding. Line-ending conversion changes the hash of a text file. Hex digests may be upper or lower case for the same value. The same file hashed in text mode on Windows can differ.

## Example report

```
larev: digest 1: ok - truncated digests are common in UIs but weaker
larev: digest 2: fix - SRI strings prefix the algorithm name, which plain digests l
larev: digest 3: warn - base64 and base64url encodings differ in two characters and 
larev: digest 4: fix - line-ending conversion changes the hash of a text file
larev: digest 5: ok - hex digests may be upper or lower case for the same value
larev: digest 6: ok - the same file hashed in text mode on Windows can differ
larev: digest 7: warn - truncated digests are common in UIs but weaker
larev: digest 8: ok - SRI strings prefix the algorithm name, which plain digests l
larev: digest 9: fix - base64 and base64url encodings differ in two characters and 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
