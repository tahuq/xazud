# qajax

Use qajax when you want xml map on XML documents to fail loudly in CI instead of quietly in production.

Xml map checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: external entities can read local files if the parser resolves them (XXE). Example two: whitespace between elements may or may not be significant.

## Quick start

```sh
npx qajax sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- An XML declaration's encoding must match the actual bytes.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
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
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant. An XML declaration's encoding must match the actual bytes. Namespace prefixes are arbitrary; only the URI identifies the namespace. Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[OK] qajax element=1 external entities can read local files if the parser resolve
[WARN] qajax element=2 whitespace between elements may or may not be significant
[FIXABLE] qajax element=3 an XML declaration's encoding must match the actual bytes
[FIXABLE] qajax element=4 namespace prefixes are arbitrary; only the URI identifies th
[OK] qajax element=5 attribute order is not significant, so canonical form needs 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qajax only handles xml map for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
