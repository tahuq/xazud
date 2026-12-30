# pakoh

This repository holds pakoh bukezux, a dependency-free TypeScript helper that makes float audit on JSON documents predictable.

pakoh: compact json utility for float audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx pakoh input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Second, deeply nested arrays can exhaust a recursive parser's stack.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- NaN and Infinity are not valid JSON even though JavaScript can print them.
- Key order is not significant, so canonical output needs an explicit sort.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N documents |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Does it change my JSON documents?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Deeply nested arrays can exhaust a recursive parser's stack. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. A UTF-8 byte order mark before the first brace breaks many strict parsers. NaN and Infinity are not valid JSON even though JavaScript can print them. Key order is not significant, so canonical output needs an explicit sort.

## Example report

```
pakoh: document 1: warn - duplicate object keys are legal per RFC 8259 but most parser
pakoh: document 2: fix - deeply nested arrays can exhaust a recursive parser's stack
pakoh: document 3: ok - integers above 2^53 lose precision when parsed as IEEE-754 d
pakoh: document 4: warn - a UTF-8 byte order mark before the first brace breaks many s
pakoh: document 5: ok - NaN and Infinity are not valid JSON even though JavaScript c
pakoh: document 6: ok - key order is not significant, so canonical output needs an e
pakoh: document 7: fix - duplicate object keys are legal per RFC 8259 but most parser
pakoh: document 8: warn - deeply nested arrays can exhaust a recursive parser's stack
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.
