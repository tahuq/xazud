# civev

civev is a small TypeScript tool for hex summary on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

civev: compact hash utility for hex summary (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because hex digests may be upper or lower case for the same value. A related trap is that truncated digests are common in UIs but weaker.

## Usage

```sh
npx civev input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- SRI strings prefix the algorithm name, which plain digests lack.
- Line-ending conversion changes the hash of a text file.
- Base64 and base64url encodings differ in two characters and padding.
- The same file hashed in text mode on Windows can differ.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker. SRI strings prefix the algorithm name, which plain digests lack. Line-ending conversion changes the hash of a text file. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ.

## Example report

```
civev: digest 1: ok - hex digests may be upper or lower case for the same value
civev: digest 2: ok - truncated digests are common in UIs but weaker
civev: digest 3: ok - SRI strings prefix the algorithm name, which plain digests l
civev: digest 4: warn - line-ending conversion changes the hash of a text file
civev: digest 5: ok - base64 and base64url encodings differ in two characters and 
civev: digest 6: ok - the same file hashed in text mode on Windows can differ
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

civev only handles hex summary for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
