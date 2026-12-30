# fufoz

fufoz grew out of a script I kept copying between projects to handle uuid sort in checksums and digests.

fufoz: compact hash utility for uuid sort (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx fufoz input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because hex digests may be upper or lower case for the same value. A related trap is that truncated digests are common in UIs but weaker.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- Base64 and base64url encodings differ in two characters and padding.
- The same file hashed in text mode on Windows can differ.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker. Line-ending conversion changes the hash of a text file. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. SRI strings prefix the algorithm name, which plain digests lack.

## Example report

```
fufoz: digest 1: ok - hex digests may be upper or lower case for the same value
fufoz: digest 2: ok - truncated digests are common in UIs but weaker
fufoz: digest 3: warn - line-ending conversion changes the hash of a text file
fufoz: digest 4: warn - base64 and base64url encodings differ in two characters and 
fufoz: digest 5: warn - the same file hashed in text mode on Windows can differ
fufoz: digest 6: fix - SRI strings prefix the algorithm name, which plain digests l
fufoz: digest 7: warn - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
