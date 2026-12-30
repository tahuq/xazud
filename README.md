# figec

figec checks environment files for defaults audit problems and prints a short, stable report you can diff in CI.

figec: compact env utility for defaults audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because export prefixes are accepted by some loaders and not others. A related trap is that multi-line values need quotes and are often mishandled.

## Usage

```sh
npx figec input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Secrets end up in .env files that get committed.
- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.
- Duplicate keys silently override earlier ones.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Export prefixes are accepted by some loaders and not others. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones.

## Example report

```
figec: variable 1: fix - export prefixes are accepted by some loaders and not others
figec: variable 2: warn - multi-line values need quotes and are often mishandled
figec: variable 3: ok - secrets end up in .env files that get committed
figec: variable 4: fix - .env files have no single standard for quoting or escaping
figec: variable 5: fix - variable expansion like ${VAR} is loader-specific
figec: variable 6: warn - duplicate keys silently override earlier ones
figec: variable 7: warn - export prefixes are accepted by some loaders and not others
figec: variable 8: ok - multi-line values need quotes and are often mishandled
figec: variable 9: fix - secrets end up in .env files that get committed
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
