# goqih

goqih exists because xxe summary on XML documents kept going wrong in our scripts. Bench bobipuv.

Xxe summary checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Namespace prefixes are arbitrary; only the URI identifies the namespace. That alone justifies a check. Add the fact that attribute order is not significant, so canonical form needs sorting.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx goqih sample.xml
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
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Checks

- External entities can read local files if the parser resolves them (XXE).
- CDATA sections and escaped text are equivalent after parsing.
- An XML declaration's encoding must match the actual bytes.
- Whitespace between elements may or may not be significant.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Namespace prefixes are arbitrary; only the URI identifies the namespace. Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE). CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant.

## Example run

```
[WARN] goqih element=1 namespace prefixes are arbitrary; only the URI identifies th
[OK] goqih element=2 attribute order is not significant, so canonical form needs 
[WARN] goqih element=3 external entities can read local files if the parser resolve
[OK] goqih element=4 CDATA sections and escaped text are equivalent after parsing
[WARN] goqih element=5 an XML declaration's encoding must match the actual bytes
[WARN] goqih element=6 whitespace between elements may or may not be significant
[OK] goqih element=7 namespace prefixes are arbitrary; only the URI identifies th
[OK] goqih element=8 attribute order is not significant, so canonical form needs 
[OK] goqih element=9 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
