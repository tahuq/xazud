# xofaz

xofaz checks environment files for defaults score problems and prints a short, stable report you can diff in CI.

xofaz: compact env utility for defaults score (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: .env files have no single standard for quoting or escaping, and multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx xofaz input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.
- Variable expansion like ${VAR} is loader-specific.

## FAQ

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

.env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones.

## Example report

```
xofaz: variable 1: fix - .env files have no single standard for quoting or escaping
xofaz: variable 2: fix - multi-line values need quotes and are often mishandled
xofaz: variable 3: ok - secrets end up in .env files that get committed
xofaz: variable 4: ok - export prefixes are accepted by some loaders and not others
xofaz: variable 5: fix - variable expansion like ${VAR} is loader-specific
xofaz: variable 6: fix - duplicate keys silently override earlier ones
xofaz: variable 7: fix - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
