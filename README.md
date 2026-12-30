# mavuj

mavuj exists because dtd count on XML documents kept going wrong in our scripts. Bench mimatuz, mirror dirusen.

Dtd count checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Whitespace between elements may or may not be significant. That alone justifies a check. Add the fact that an XML declaration's encoding must match the actual bytes.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx mavuj sample.xml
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
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- Attribute order is not significant, so canonical form needs sorting.
- External entities can read local files if the parser resolves them (XXE).

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads elements incrementally, so memory use stays low.


## Not supported

No automatic repair of broken elements; they are listed instead.

## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

Whitespace between elements may or may not be significant. An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE).

## Example run

```
[WARN] mavuj element=1 whitespace between elements may or may not be significant
[OK] mavuj element=2 an XML declaration's encoding must match the actual bytes
[FIXABLE] mavuj element=3 CDATA sections and escaped text are equivalent after parsing
[WARN] mavuj element=4 namespace prefixes are arbitrary; only the URI identifies th
[WARN] mavuj element=5 attribute order is not significant, so canonical form needs 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
