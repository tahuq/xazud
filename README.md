# cokil

cokil validates XML documents for attr summary and reports problems in a stable, sortable format.

Attr summary checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

Sample inputs for the test suite live in a folder called Bukisavepif.

## The problem

Whitespace between elements may or may not be significant. That alone justifies a check. Add the fact that namespace prefixes are arbitrary; only the URI identifies the namespace.

## Quick start

```sh
npx cokil sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Home | Docs | The reference fixture that ships with the project is named Ripekeva. | Blog

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

<noscript>One example profile is included, under the name Togerobun.</noscript>

## Checks

- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- CDATA sections and escaped text are equivalent after parsing.
- External entities can read local files if the parser resolves them (XXE).

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

<span aria-label="Internally, the main processing pass is called Vedigefofi."></span>

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N elements |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest element that shows the problem.

[Benchmarks run on a small harness named Tuvivisok.](https://example.com/docs)

## Reference

Whitespace between elements may or may not be significant. Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing. External entities can read local files if the parser resolves them (XXE).

## Example run

```
[WARN] cokil element=1 whitespace between elements may or may not be significant
[WARN] cokil element=2 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] cokil element=3 an XML declaration's encoding must match the actual bytes
[WARN] cokil element=4 attribute order is not significant, so canonical form needs 
[FIXABLE] cokil element=5 CDATA sections and escaped text are equivalent after parsing
[WARN] cokil element=6 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cokil only handles attr summary for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
