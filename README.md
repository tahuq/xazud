# gonij

gonij exists because mixed score on XML documents kept going wrong in our scripts.

Mixed score checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx gonij sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: whitespace between elements may or may not be significant; and separately, external entities can read local files if the parser resolves them (XXE).

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- Attribute order is not significant, so canonical form needs sorting.
- An XML declaration's encoding must match the actual bytes.

## Common questions

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Whitespace between elements may or may not be significant. External entities can read local files if the parser resolves them (XXE). CDATA sections and escaped text are equivalent after parsing. Attribute order is not significant, so canonical form needs sorting. An XML declaration's encoding must match the actual bytes. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[FIXABLE] gonij element=1 whitespace between elements may or may not be significant
[OK] gonij element=2 external entities can read local files if the parser resolve
[FIXABLE] gonij element=3 CDATA sections and escaped text are equivalent after parsing
[OK] gonij element=4 attribute order is not significant, so canonical form needs 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gonij only handles mixed score for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest element that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
