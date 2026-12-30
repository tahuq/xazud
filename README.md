# kemeh

This repository holds kemeh, a dependency-free TypeScript helper that makes flag sort on environment files predictable.

kemeh: compact env utility for flag sort (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx kemeh input.env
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
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N variables |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |

## Why

The tool exists because secrets end up in .env files that get committed. A related trap is that export prefixes are accepted by some loaders and not others.

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Multi-line values need quotes and are often mishandled.
- Duplicate keys silently override earlier ones.

## FAQ

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific.

## Example report

```
kemeh: variable 1: ok - secrets end up in .env files that get committed
kemeh: variable 2: ok - export prefixes are accepted by some loaders and not others
kemeh: variable 3: ok - .env files have no single standard for quoting or escaping
kemeh: variable 4: fix - multi-line values need quotes and are often mishandled
kemeh: variable 5: fix - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
