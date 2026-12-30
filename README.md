# cobom

cobom validates XML documents for xxe sort and reports problems in a stable, sortable format.

Xxe sort checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx cobom sample.xml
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
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## The problem

Whitespace between elements may or may not be significant. That alone justifies a check. Add the fact that attribute order is not significant, so canonical form needs sorting.

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- An XML declaration's encoding must match the actual bytes.
- External entities can read local files if the parser resolves them (XXE).

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Whitespace between elements may or may not be significant. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. External entities can read local files if the parser resolves them (XXE). CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[OK] cobom element=1 whitespace between elements may or may not be significant
[FIXABLE] cobom element=2 attribute order is not significant, so canonical form needs 
[FIXABLE] cobom element=3 namespace prefixes are arbitrary; only the URI identifies th
[OK] cobom element=4 an XML declaration's encoding must match the actual bytes
[FIXABLE] cobom element=5 external entities can read local files if the parser resolve
[WARN] cobom element=6 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cobom only handles xxe sort for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
