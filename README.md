# lurof

lurof checks checksums and digests for hex summary problems and prints a short, stable report you can diff in CI.

lurof: compact hash utility for hex summary (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx lurof input.hash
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
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N digests |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: base64 and base64url encodings differ in two characters and padding, and the same file hashed in text mode on Windows can differ.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- SRI strings prefix the algorithm name, which plain digests lack.
- Hex digests may be upper or lower case for the same value.
- Truncated digests are common in UIs but weaker.

## FAQ

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker.

## Example report

```
lurof: digest 1: fix - base64 and base64url encodings differ in two characters and 
lurof: digest 2: warn - the same file hashed in text mode on Windows can differ
lurof: digest 3: warn - line-ending conversion changes the hash of a text file
lurof: digest 4: warn - SRI strings prefix the algorithm name, which plain digests l
lurof: digest 5: warn - hex digests may be upper or lower case for the same value
lurof: digest 6: ok - truncated digests are common in UIs but weaker
lurof: digest 7: ok - base64 and base64url encodings differ in two characters and 
lurof: digest 8: fix - the same file hashed in text mode on Windows can differ
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
