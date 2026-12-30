# sakol

This repository holds sakol, a dependency-free TypeScript helper that makes sri report on checksums and digests predictable.

sakol: compact hash utility for sri report (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because truncated digests are common in UIs but weaker. A related trap is that SRI strings prefix the algorithm name, which plain digests lack.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx sakol input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N digests |

## Edge cases it handles

- Hex digests may be upper or lower case for the same value.
- Line-ending conversion changes the hash of a text file.
- The same file hashed in text mode on Windows can differ.
- Base64 and base64url encodings differ in two characters and padding.

## FAQ

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.


## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Truncated digests are common in UIs but weaker. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value. Line-ending conversion changes the hash of a text file. The same file hashed in text mode on Windows can differ. Base64 and base64url encodings differ in two characters and padding.

## Example report

```
sakol: digest 1: warn - truncated digests are common in UIs but weaker
sakol: digest 2: ok - SRI strings prefix the algorithm name, which plain digests l
sakol: digest 3: fix - hex digests may be upper or lower case for the same value
sakol: digest 4: warn - line-ending conversion changes the hash of a text file
sakol: digest 5: warn - the same file hashed in text mode on Windows can differ
sakol: digest 6: ok - base64 and base64url encodings differ in two characters and 
sakol: digest 7: warn - truncated digests are common in UIs but weaker
sakol: digest 8: fix - SRI strings prefix the algorithm name, which plain digests l
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.
