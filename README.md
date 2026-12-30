# vetag

This repository holds vetag, a dependency-free TypeScript helper that makes multiline stats on environment files predictable.

vetag: compact env utility for multiline stats (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: export prefixes are accepted by some loaders and not others, and multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx vetag input.env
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
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Secrets end up in .env files that get committed.
- Variable expansion like ${VAR} is loader-specific.
- Duplicate keys silently override earlier ones.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Export prefixes are accepted by some loaders and not others. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones.

## Example report

```
vetag: variable 1: ok - export prefixes are accepted by some loaders and not others
vetag: variable 2: fix - multi-line values need quotes and are often mishandled
vetag: variable 3: ok - .env files have no single standard for quoting or escaping
vetag: variable 4: fix - secrets end up in .env files that get committed
vetag: variable 5: ok - variable expansion like ${VAR} is loader-specific
vetag: variable 6: warn - duplicate keys silently override earlier ones
vetag: variable 7: warn - export prefixes are accepted by some loaders and not others
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
