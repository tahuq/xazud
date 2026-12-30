# jewub

jewub melalin checks environment files for unused audit problems and prints a short, stable report you can diff in CI.

jewub: compact env utility for unused audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because duplicate keys silently override earlier ones. A related trap is that secrets end up in .env files that get committed.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx jewub input.env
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
| `--max N` | stop after N variables |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Variable expansion like ${VAR} is loader-specific.
- Export prefixes are accepted by some loaders and not others.
- Multi-line values need quotes and are often mishandled.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Duplicate keys silently override earlier ones. Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping.

## Example report

```
jewub: variable 1: warn - duplicate keys silently override earlier ones
jewub: variable 2: fix - secrets end up in .env files that get committed
jewub: variable 3: ok - variable expansion like ${VAR} is loader-specific
jewub: variable 4: fix - export prefixes are accepted by some loaders and not others
jewub: variable 5: warn - multi-line values need quotes and are often mishandled
jewub: variable 6: warn - .env files have no single standard for quoting or escaping
jewub: variable 7: fix - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

jewub only handles unused audit for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
