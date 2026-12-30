# luqoh

luqoh checks JSON documents for float score problems and prints a short, stable report you can diff in CI.

luqoh: compact json utility for float score (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. A related trap is that deeply nested arrays can exhaust a recursive parser's stack.

## Usage

```sh
npx luqoh input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- NaN and Infinity are not valid JSON even though JavaScript can print them.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N documents |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Deeply nested arrays can exhaust a recursive parser's stack. NaN and Infinity are not valid JSON even though JavaScript can print them. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. A UTF-8 byte order mark before the first brace breaks many strict parsers. Key order is not significant, so canonical output needs an explicit sort.

## Example report

```
luqoh: document 1: ok - duplicate object keys are legal per RFC 8259 but most parser
luqoh: document 2: fix - deeply nested arrays can exhaust a recursive parser's stack
luqoh: document 3: warn - NaN and Infinity are not valid JSON even though JavaScript c
luqoh: document 4: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
luqoh: document 5: fix - a UTF-8 byte order mark before the first brace breaks many s
luqoh: document 6: ok - key order is not significant, so canonical output needs an e
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

luqoh only handles float score for JSON documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
