# boxab

Use boxab when you want xml watch on XML documents to fail loudly in CI instead of quietly in production.

Xml watch checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: external entities can read local files if the parser resolves them (XXE); and separately, an XML declaration's encoding must match the actual bytes.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx boxab sample.xml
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N elements |
| `--stop` | halt after the first failing check |

## Checks

- Whitespace between elements may or may not be significant.
- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

External entities can read local files if the parser resolves them (XXE). An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[OK] boxab element=1 external entities can read local files if the parser resolve
[WARN] boxab element=2 an XML declaration's encoding must match the actual bytes
[OK] boxab element=3 whitespace between elements may or may not be significant
[FIXABLE] boxab element=4 attribute order is not significant, so canonical form needs 
[FIXABLE] boxab element=5 namespace prefixes are arbitrary; only the URI identifies th
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

boxab only handles xml watch for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
