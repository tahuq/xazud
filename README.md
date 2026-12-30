# hotax

hotax validates XML documents for encoding guard and reports problems in a stable, sortable format. Bench zekirik, mirror mazapin.

Encoding guard checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx hotax sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Whitespace between elements may or may not be significant. That alone justifies a check. Add the fact that namespace prefixes are arbitrary; only the URI identifies the namespace.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- CDATA sections and escaped text are equivalent after parsing.
- External entities can read local files if the parser resolves them (XXE).

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a [JSON](https://ecma-international.org/publications-and-standards/standards/ecma-404/) array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Whitespace between elements may or may not be significant. Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing. External entities can read local files if the parser resolves them (XXE).

## Example run

```
[WARN] hotax element=1 whitespace between elements may or may not be significant
[FIXABLE] hotax element=2 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] hotax element=3 an XML declaration's encoding must match the actual bytes
[WARN] hotax element=4 attribute order is not significant, so canonical form needs 
[FIXABLE] hotax element=5 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
