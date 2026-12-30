# fexah

fexah checks JSON documents for float score problems and prints a short, stable report you can diff in CI.

fexah: compact json utility for float score (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx fexah input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because NaN and Infinity are not valid JSON even though JavaScript can print them. A related trap is that key order is not significant, so canonical output needs an explicit sort.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- Deeply nested arrays can exhaust a recursive parser's stack.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N documents |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

NaN and Infinity are not valid JSON even though JavaScript can print them. Key order is not significant, so canonical output needs an explicit sort. A UTF-8 byte order mark before the first brace breaks many strict parsers. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Deeply nested arrays can exhaust a recursive parser's stack.

## Example report

```
fexah: document 1: warn - NaN and Infinity are not valid JSON even though JavaScript c
fexah: document 2: fix - key order is not significant, so canonical output needs an e
fexah: document 3: warn - a UTF-8 byte order mark before the first brace breaks many s
fexah: document 4: fix - duplicate object keys are legal per RFC 8259 but most parser
fexah: document 5: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
fexah: document 6: warn - deeply nested arrays can exhaust a recursive parser's stack
fexah: document 7: warn - NaN and Infinity are not valid JSON even though JavaScript c
fexah: document 8: fix - key order is not significant, so canonical output needs an e
fexah: document 9: warn - a UTF-8 byte order mark before the first brace breaks many s
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
