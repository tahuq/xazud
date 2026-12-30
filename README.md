# tiqel

tiqel checks checksums and digests for sri audit problems and prints a short, stable report you can diff in CI.

tiqel: compact hash utility for sri audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because SRI strings prefix the algorithm name, which plain digests lack. A related trap is that the same file hashed in text mode on Windows can differ.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx tiqel input.hash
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
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- Hex digests may be upper or lower case for the same value.
- Line-ending conversion changes the hash of a text file.
- Base64 and base64url encodings differ in two characters and padding.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

SRI strings prefix the algorithm name, which plain digests lack. The same file hashed in text mode on Windows can differ. Hex digests may be upper or lower case for the same value. Line-ending conversion changes the hash of a text file. Base64 and base64url encodings differ in two characters and padding. Truncated digests are common in UIs but weaker.

## Example report

```
tiqel: digest 1: ok - SRI strings prefix the algorithm name, which plain digests l
tiqel: digest 2: fix - the same file hashed in text mode on Windows can differ
tiqel: digest 3: fix - hex digests may be upper or lower case for the same value
tiqel: digest 4: warn - line-ending conversion changes the hash of a text file
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
