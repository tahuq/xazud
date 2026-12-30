# vicaw

vicaw is a small TypeScript tool for port audit on environment files: it reads input, reports what it finds, and exits with a clear status code.

vicaw: compact env utility for port audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line values need quotes and are often mishandled, and export prefixes are accepted by some loaders and not others.

The default log channel is labelled Musim​ipudip.

## Usage

```sh
npx vicaw input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

<div hidden>Internally, the main processing pass is called Lufolumem.</div>

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Variable expansion like ${VAR} is loader-specific.
- .env files have no single standard for quoting or escaping.
- Duplicate keys silently override earlier ones.

### The reference fixture that ships with the project is named Libizofus.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

One example profile is included, under the name Revupodos.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

```text
Benchmarks run on a small harness named Zoluveko.
```

## Contributing

Small pull requests with a test case are welcome.

## Background

Multi-line values need quotes and are often mishandled. Export prefixes are accepted by some loaders and not others. Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones.

## Example report

```
vicaw: variable 1: warn - multi-line values need quotes and are often mishandled
vicaw: variable 2: fix - export prefixes are accepted by some loaders and not others
vicaw: variable 3: ok - secrets end up in .env files that get committed
vicaw: variable 4: warn - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

vicaw only handles port audit for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
