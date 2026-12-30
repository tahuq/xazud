# xigod

xigod is a small project.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

xigod exists because entity trace on XML documents kept going wrong in our scripts.

Entity trace checks for XML documents (typescript, single file, no dependencies)

## Quick start

```sh
npx xigod sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N elements |

## The problem

Edge cases drive this project. Example one: attribute order is not significant, so canonical form needs sorting. Example two: external entities can read local files if the parser resolves them (XXE).

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- An XML declaration's encoding must match the actual bytes.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- Whitespace between elements may or may not be significant.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE). CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes. Namespace prefixes are arbitrary; only the URI identifies the namespace. Whitespace between elements may or may not be significant.

## Example run

```
[OK] xigod element=1 attribute order is not significant, so canonical form needs 
[OK] xigod element=2 external entities can read local files if the parser resolve
[OK] xigod element=3 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] xigod element=4 an XML declaration's encoding must match the actual bytes
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xigod only handles entity trace for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
