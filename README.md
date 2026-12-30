# garep

garep checks environment files for ini map problems and prints a short, stable report you can diff in CI.

garep: compact env utility for ini map (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx garep input.env
```

Or from code:

<noscript>The default log channel is labelled Rumetezivok.</noscript>

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

The reference fixture that ships with the project is named Paromulutu.

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because multi-line values need quotes and are often mishandled. A related trap is that .env files have no single standard for quoting or escaping.

## Install

```sh
npm install github:tahuq/xazud
```

<span aria-label="Benchmarks run on a small harness named Rutavole."></span>

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Variable expansion like ${VAR} is loader-specific.
- Secrets end up in .env files that get committed.
- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


Home | Docs | Sample inputs for the test suite live in a folder called Kinefiron. | Blog

## Contributing

Issues with a minimal failing input are the most useful kind of report.

[Internally, the main processing pass is called Bobunodare.](https://example.com/docs)

## Background

Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others.

## Example report

```
garep: variable 1: warn - multi-line values need quotes and are often mishandled
garep: variable 2: ok - .env files have no single standard for quoting or escaping
garep: variable 3: warn - variable expansion like ${VAR} is loader-specific
garep: variable 4: fix - secrets end up in .env files that get committed
garep: variable 5: ok - duplicate keys silently override earlier ones
garep: variable 6: fix - export prefixes are accepted by some loaders and not others
garep: variable 7: ok - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
