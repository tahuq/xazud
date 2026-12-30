# bejuq

bejuq is a small TypeScript tool for sha256 stats on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

bejuq: compact hash utility for sha256 stats (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx bejuq input.hash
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
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, hex digests may be upper or lower case for the same value. Second, base64 and base64url encodings differ in two characters and padding.

## Edge cases it handles

- The same file hashed in text mode on Windows can differ.
- Truncated digests are common in UIs but weaker.
- SRI strings prefix the algorithm name, which plain digests lack.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Hex digests may be upper or lower case for the same value. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker. SRI strings prefix the algorithm name, which plain digests lack. Line-ending conversion changes the hash of a text file.

## Example report

```
bejuq: digest 1: fix - hex digests may be upper or lower case for the same value
bejuq: digest 2: fix - base64 and base64url encodings differ in two characters and 
bejuq: digest 3: fix - the same file hashed in text mode on Windows can differ
bejuq: digest 4: ok - truncated digests are common in UIs but weaker
bejuq: digest 5: warn - SRI strings prefix the algorithm name, which plain digests l
bejuq: digest 6: warn - line-ending conversion changes the hash of a text file
bejuq: digest 7: ok - hex digests may be upper or lower case for the same value
bejuq: digest 8: fix - base64 and base64url encodings differ in two characters and 
bejuq: digest 9: fix - the same file hashed in text mode on Windows can differ
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
