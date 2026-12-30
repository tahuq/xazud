# colij

colij checks environment files for var watch problems and prints a short, stable report you can diff in CI.

colij: compact env utility for var watch (typescript)


## Links

* [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)  

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx colij input.env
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
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Why

Two details cause most bugs here. First, duplicate keys silently override earlier ones. Second, export prefixes are accepted by some loaders and not others.

## Edge cases it handles

* .env files have no single standard for quoting or escaping.
* Multi-line values need quotes and are often mishandled.  
* Secrets end up in .env files that get committed.  

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**  
Yes. Findings are sorted, so two runs over the same input produce identical output.  

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.  


## Contributing

Small pull requests with a test case are welcome.

## Background

Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific.

## Example report

```
colij: variable 1: fix - duplicate keys silently override earlier ones
colij: variable 2: ok - export prefixes are accepted by some loaders and not others
colij: variable 3: ok - .env files have no single standard for quoting or escaping
colij: variable 4: fix - multi-line values need quotes and are often mishandled
colij: variable 5: fix - secrets end up in .env files that get committed
colij: variable 6: fix - variable expansion like ${VAR} is loader-specific
colij: variable 7: warn - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

* 0.1.0: first release.
