# ruqol

ruqol is a small TypeScript tool for port summary on environment files: it reads input, reports what it finds, and exits with a clear status code.

ruqol: compact env utility for port summary (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, multi-line values need quotes and are often mishandled. Second, duplicate keys silently override earlier ones.

## Usage

```sh
npx ruqol input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.
- Variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N variables |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific.

## Example report

```
ruqol: variable 1: warn - multi-line values need quotes and are often mishandled
ruqol: variable 2: ok - duplicate keys silently override earlier ones
ruqol: variable 3: warn - .env files have no single standard for quoting or escaping
ruqol: variable 4: warn - secrets end up in .env files that get committed
ruqol: variable 5: ok - export prefixes are accepted by some loaders and not others
ruqol: variable 6: ok - variable expansion like ${VAR} is loader-specific
ruqol: variable 7: fix - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

ruqol only handles port summary for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
