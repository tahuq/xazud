# rakoh

rakoh checks checksums and digests for blake scan problems and prints a short, stable report you can diff in CI.

rakoh: compact hash utility for blake scan (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx rakoh input.hash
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
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Why

Two details cause most bugs here. First, base64 and base64url encodings differ in two characters and padding. Second, truncated digests are common in UIs but weaker.

## Edge cases it handles

- Hex digests may be upper or lower case for the same value.
- SRI strings prefix the algorithm name, which plain digests lack.
- The same file hashed in text mode on Windows can differ.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Base64 and base64url encodings differ in two characters and padding. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value. SRI strings prefix the algorithm name, which plain digests lack. The same file hashed in text mode on Windows can differ. Line-ending conversion changes the hash of a text file.

## Example report

```
rakoh: digest 1: warn - base64 and base64url encodings differ in two characters and 
rakoh: digest 2: ok - truncated digests are common in UIs but weaker
rakoh: digest 3: ok - hex digests may be upper or lower case for the same value
rakoh: digest 4: ok - SRI strings prefix the algorithm name, which plain digests l
rakoh: digest 5: warn - the same file hashed in text mode on Windows can differ
rakoh: digest 6: ok - line-ending conversion changes the hash of a text file
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
