# gifus

This repository holds gifus, a dependency-free TypeScript helper that makes chunk audit on checksums and digests predictable.

gifus: compact hash utility for chunk audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx gifus input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: base64 and base64url encodings differ in two characters and padding, and line-ending conversion changes the hash of a text file.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Truncated digests are common in UIs but weaker.
- Hex digests may be upper or lower case for the same value.
- The same file hashed in text mode on Windows can differ.
- SRI strings prefix the algorithm name, which plain digests lack.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N digests |

## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

## FAQ

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Base64 and base64url encodings differ in two characters and padding. Line-ending conversion changes the hash of a text file. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value. The same file hashed in text mode on Windows can differ. SRI strings prefix the algorithm name, which plain digests lack.

## Example report

```
gifus: digest 1: fix - base64 and base64url encodings differ in two characters and 
gifus: digest 2: fix - line-ending conversion changes the hash of a text file
gifus: digest 3: warn - truncated digests are common in UIs but weaker
gifus: digest 4: fix - hex digests may be upper or lower case for the same value
gifus: digest 5: warn - the same file hashed in text mode on Windows can differ
gifus: digest 6: ok - SRI strings prefix the algorithm name, which plain digests l
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
