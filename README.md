# vituf

This repository holds vituf, a dependency-free TypeScript helper that makes path report on environment files predictable.

vituf: compact env utility for path report (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx vituf input.env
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
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

The tool exists because secrets end up in .env files that get committed. A related trap is that duplicate keys silently override earlier ones.

## Edge cases it handles

- Multi-line values need quotes and are often mishandled.
- Variable expansion like ${VAR} is loader-specific.
- .env files have no single standard for quoting or escaping.

## FAQ

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Variable expansion like ${VAR} is loader-specific. .env files have no single standard for quoting or escaping. Export prefixes are accepted by some loaders and not others.

## Example report

```
vituf: variable 1: ok - secrets end up in .env files that get committed
vituf: variable 2: ok - duplicate keys silently override earlier ones
vituf: variable 3: warn - multi-line values need quotes and are often mishandled
vituf: variable 4: ok - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

vituf only handles path report for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
