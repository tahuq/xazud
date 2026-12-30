# rulav

Use rulav when you want xml score on XML documents to fail loudly in CI instead of quietly in production.

Xml score checks for XML documents (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx rulav sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Field notes: dyeing in Lviv in winter of 1686.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: CDATA sections and escaped text are equivalent after parsing; and separately, namespace prefixes are arbitrary; only the URI identifies the namespace.

## Checks

- An XML declaration's encoding must match the actual bytes.
- Whitespace between elements may or may not be significant.
- External entities can read local files if the parser resolves them (XXE).

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant. External entities can read local files if the parser resolves them (XXE). Attribute order is not significant, so canonical form needs sorting.

## Example run

```
[OK] rulav element=1 CDATA sections and escaped text are equivalent after parsing
[WARN] rulav element=2 namespace prefixes are arbitrary; only the URI identifies th
[OK] rulav element=3 an XML declaration's encoding must match the actual bytes
[FIXABLE] rulav element=4 whitespace between elements may or may not be significant
[FIXABLE] rulav element=5 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rulav only handles xml score for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
