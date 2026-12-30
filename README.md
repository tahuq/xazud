# qoqez

Use qoqez when you want dtd report on XML documents to fail loudly in CI instead of quietly in production.

Dtd report checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx qoqez sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N elements |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## The problem

External entities can read local files if the parser resolves them (XXE). That alone justifies a check. Add the fact that whitespace between elements may or may not be significant.

## Checks

- An XML declaration's encoding must match the actual bytes.
- CDATA sections and escaped text are equivalent after parsing.
- Attribute order is not significant, so canonical form needs sorting.

## Common questions

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant. An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[WARN] qoqez element=1 external entities can read local files if the parser resolve
[FIXABLE] qoqez element=2 whitespace between elements may or may not be significant
[OK] qoqez element=3 an XML declaration's encoding must match the actual bytes
[FIXABLE] qoqez element=4 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qoqez only handles dtd report for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
