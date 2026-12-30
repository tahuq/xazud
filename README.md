# lugiv

lugiv exists because cdata sort on XML documents kept going wrong in our scripts.

Cdata sort checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx lugiv sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## The problem

What goes wrong in practice: external entities can read local files if the parser resolves them (XXE); and separately, whitespace between elements may or may not be significant.

## Checks

- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- An XML declaration's encoding must match the actual bytes.
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[FIXABLE] lugiv element=1 external entities can read local files if the parser resolve
[WARN] lugiv element=2 whitespace between elements may or may not be significant
[OK] lugiv element=3 attribute order is not significant, so canonical form needs 
[FIXABLE] lugiv element=4 namespace prefixes are arbitrary; only the URI identifies th
[OK] lugiv element=5 an XML declaration's encoding must match the actual bytes
[FIXABLE] lugiv element=6 CDATA sections and escaped text are equivalent after parsing
[OK] lugiv element=7 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lugiv only handles cdata sort for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
