# nafux

nafux grew out of a script I kept copying between projects to handle dotenv map in environment files.

nafux: compact env utility for dotenv map (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, variable expansion like ${VAR} is loader-specific. Second, .env files have no single standard for quoting or escaping.

## Usage

```sh
npx nafux input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- Duplicate keys silently override earlier ones.
- Secrets end up in .env files that get committed.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Variable expansion like ${VAR} is loader-specific. .env files have no single standard for quoting or escaping. Export prefixes are accepted by some loaders and not others. Duplicate keys silently override earlier ones. Secrets end up in .env files that get committed. Multi-line values need quotes and are often mishandled.

## Example report

```
nafux: variable 1: warn - variable expansion like ${VAR} is loader-specific
nafux: variable 2: fix - .env files have no single standard for quoting or escaping
nafux: variable 3: fix - export prefixes are accepted by some loaders and not others
nafux: variable 4: ok - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

nafux only handles dotenv map for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest variable that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
