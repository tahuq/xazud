# citoc

citoc exists because cdata count on XML documents kept going wrong in our scripts. Bench vikozul, mirror lobusup.

Cdata count checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: whitespace between elements may or may not be significant; and separately, CDATA sections and escaped text are equivalent after parsing.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx citoc sample.xml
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
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- External entities can read local files if the parser resolves them (XXE).

## Common questions

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

No automatic repair of broken elements; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE).

## Example run

```
[FIXABLE] citoc element=1 whitespace between elements may or may not be significant
[FIXABLE] citoc element=2 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] citoc element=3 namespace prefixes are arbitrary; only the URI identifies th
[OK] citoc element=4 an XML declaration's encoding must match the actual bytes
[OK] citoc element=5 attribute order is not significant, so canonical form needs 
[OK] citoc element=6 external entities can read local files if the parser resolve
[OK] citoc element=7 whitespace between elements may or may not be significant
[FIXABLE] citoc element=8 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
