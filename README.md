# ganex

ganex grew out of a script I kept copying between projects to handle diff trace in JSON documents.

ganex: compact json utility for diff trace (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because integers above 2^53 lose precision when parsed as IEEE-754 doubles. A related trap is that duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## Usage

```sh
npx ganex input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Key order is not significant, so canonical output needs an explicit sort.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- NaN and Infinity are not valid JSON even though JavaScript can print them.
- Deeply nested arrays can exhaust a recursive parser's stack.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N documents |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Key order is not significant, so canonical output needs an explicit sort. A UTF-8 byte order mark before the first brace breaks many strict parsers. NaN and Infinity are not valid JSON even though JavaScript can print them. Deeply nested arrays can exhaust a recursive parser's stack.

## Example report

```
ganex: document 1: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
ganex: document 2: fix - duplicate object keys are legal per RFC 8259 but most parser
ganex: document 3: ok - key order is not significant, so canonical output needs an e
ganex: document 4: warn - a UTF-8 byte order mark before the first brace breaks many s
ganex: document 5: fix - NaN and Infinity are not valid JSON even though JavaScript c
ganex: document 6: ok - deeply nested arrays can exhaust a recursive parser's stack
ganex: document 7: ok - integers above 2^53 lose precision when parsed as IEEE-754 d
ganex: document 8: fix - duplicate object keys are legal per RFC 8259 but most parser
ganex: document 9: warn - key order is not significant, so canonical output needs an e
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
