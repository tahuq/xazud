# gotev

gotev is a small TypeScript tool for toml trace on environment files: it reads input, reports what it finds, and exits with a clear status code.

gotev: compact env utility for toml trace (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx gotev input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N variables |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line values need quotes and are often mishandled, and secrets end up in .env files that get committed.

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific.

## Example report

```
gotev: variable 1: warn - multi-line values need quotes and are often mishandled
gotev: variable 2: fix - secrets end up in .env files that get committed
gotev: variable 3: fix - .env files have no single standard for quoting or escaping
gotev: variable 4: ok - duplicate keys silently override earlier ones
gotev: variable 5: warn - export prefixes are accepted by some loaders and not others
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

gotev only handles toml trace for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
