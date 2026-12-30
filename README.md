# dobez

Use dobez when you want dtd audit on XML documents to fail loudly in CI instead of quietly in production.

Dtd audit checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: namespace prefixes are arbitrary; only the URI identifies the namespace; and separately, external entities can read local files if the parser resolves them (XXE).

## Quick start

```sh
npx dobez sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Whitespace between elements may or may not be significant.
- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- CDATA sections and escaped text are equivalent after parsing.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[FIXABLE] dobez element=1 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] dobez element=2 external entities can read local files if the parser resolve
[OK] dobez element=3 whitespace between elements may or may not be significant
[FIXABLE] dobez element=4 an XML declaration's encoding must match the actual bytes
[WARN] dobez element=5 attribute order is not significant, so canonical form needs 
[WARN] dobez element=6 CDATA sections and escaped text are equivalent after parsing
[OK] dobez element=7 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] dobez element=8 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dobez only handles dtd audit for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
