# luloc

This repository holds luloc, a dependency-free TypeScript helper that makes flag stats on environment files predictable.

luloc: compact env utility for flag stats (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx luloc input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because export prefixes are accepted by some loaders and not others. A related trap is that .env files have no single standard for quoting or escaping.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Multi-line values need quotes and are often mishandled.
- Variable expansion like ${VAR} is loader-specific.
- Duplicate keys silently override earlier ones.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Secrets end up in .env files that get committed.

## Example report

```
luloc: variable 1: ok - export prefixes are accepted by some loaders and not others
luloc: variable 2: fix - .env files have no single standard for quoting or escaping
luloc: variable 3: fix - multi-line values need quotes and are often mishandled
luloc: variable 4: warn - variable expansion like ${VAR} is loader-specific
luloc: variable 5: ok - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

luloc only handles flag stats for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
