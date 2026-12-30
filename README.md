# secok

Use secok when you want c14n guard on XML documents to fail loudly in CI instead of quietly in production.

C14n guard checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx secok sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: namespace prefixes are arbitrary; only the URI identifies the namespace; and separately, external entities can read local files if the parser resolves them (XXE).

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Attribute order is not significant, so canonical form needs sorting.
- Whitespace between elements may or may not be significant.
- CDATA sections and escaped text are equivalent after parsing.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken elements; they are listed instead.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). Attribute order is not significant, so canonical form needs sorting. Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes.

## Example run

```
[OK] secok element=1 namespace prefixes are arbitrary; only the URI identifies th
[OK] secok element=2 external entities can read local files if the parser resolve
[OK] secok element=3 attribute order is not significant, so canonical form needs 
[FIXABLE] secok element=4 whitespace between elements may or may not be significant
[WARN] secok element=5 CDATA sections and escaped text are equivalent after parsing
[OK] secok element=6 an XML declaration's encoding must match the actual bytes
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

secok only handles c14n guard for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
