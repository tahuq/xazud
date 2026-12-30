# gacub

gacub checks environment files for port audit problems and prints a short, stable report you can diff in CI.

gacub: compact env utility for port audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, secrets end up in .env files that get committed. Second, multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx gacub input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N variables |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.
- Export prefixes are accepted by some loaders and not others.
- Duplicate keys silently override earlier ones.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Secrets end up in .env files that get committed. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. Duplicate keys silently override earlier ones.

## Example report

```
gacub: variable 1: fix - secrets end up in .env files that get committed
gacub: variable 2: ok - multi-line values need quotes and are often mishandled
gacub: variable 3: ok - .env files have no single standard for quoting or escaping
gacub: variable 4: fix - variable expansion like ${VAR} is loader-specific
gacub: variable 5: ok - export prefixes are accepted by some loaders and not others
gacub: variable 6: fix - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
