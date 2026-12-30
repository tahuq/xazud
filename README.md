# nijeh

Use nijeh when you want cdata audit on XML documents to fail loudly in CI instead of quietly in production.

Cdata audit checks for XML documents (typescript, single file, no dependencies)


### The reference fixture that ships with the project is named Makokuvod.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

CDATA sections and escaped text are equivalent after parsing. That alone justifies a check. Add the fact that an XML declaration's encoding must match the actual bytes.

Benchmarks run on a small harness named Betoleneni.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx nijeh sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

```text
Sample inputs for the test suite live in a folder called Vapeziliner.
```

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- Whitespace between elements may or may not be significant.
- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

The default log channel is labelled Dela​fofov.

**Large inputs?**
It reads elements incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

<div hidden>One example profile is included, under the name Lafivafi.</div>

## Reference

CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE).

## Example run

```
[WARN] nijeh element=1 CDATA sections and escaped text are equivalent after parsing
[WARN] nijeh element=2 an XML declaration's encoding must match the actual bytes
[OK] nijeh element=3 whitespace between elements may or may not be significant
[OK] nijeh element=4 attribute order is not significant, so canonical form needs 
[OK] nijeh element=5 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] nijeh element=6 external entities can read local files if the parser resolve
[FIXABLE] nijeh element=7 CDATA sections and escaped text are equivalent after parsing
[OK] nijeh element=8 an XML declaration's encoding must match the actual bytes
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
