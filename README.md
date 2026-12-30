# gilah

gilah checks environment files for ini scan problems and prints a short, stable report you can diff in CI.

gilah: compact env utility for ini scan (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: duplicate keys silently override earlier ones, and variable expansion like ${VAR} is loader-specific.

## Usage

```sh
npx gilah input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Multi-line values need quotes and are often mishandled.
- Secrets end up in .env files that get committed.
- .env files have no single standard for quoting or escaping.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Export prefixes are accepted by some loaders and not others.

## Example report

```
gilah: variable 1: fix - duplicate keys silently override earlier ones
gilah: variable 2: ok - variable expansion like ${VAR} is loader-specific
gilah: variable 3: fix - multi-line values need quotes and are often mishandled
gilah: variable 4: warn - secrets end up in .env files that get committed
gilah: variable 5: warn - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

gilah only handles ini scan for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
