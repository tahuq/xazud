# liwiz

liwiz checks checksums and digests for nonce map problems and prints a short, stable report you can diff in CI.

liwiz: compact hash utility for nonce map (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, base64 and base64url encodings differ in two characters and padding. Second, hex digests may be upper or lower case for the same value.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx liwiz input.hash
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
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N digests |

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- SRI strings prefix the algorithm name, which plain digests lack.
- Truncated digests are common in UIs but weaker.

## FAQ

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Base64 and base64url encodings differ in two characters and padding. Hex digests may be upper or lower case for the same value. Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. Truncated digests are common in UIs but weaker. The same file hashed in text mode on Windows can differ.

## Example report

```
liwiz: digest 1: warn - base64 and base64url encodings differ in two characters and 
liwiz: digest 2: warn - hex digests may be upper or lower case for the same value
liwiz: digest 3: ok - line-ending conversion changes the hash of a text file
liwiz: digest 4: fix - SRI strings prefix the algorithm name, which plain digests l
liwiz: digest 5: fix - truncated digests are common in UIs but weaker
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
