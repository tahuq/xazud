# lexiw

lexiw is a small project.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Attribute order is not significant, so canonical form needs sorting. That alone justifies a check. Add the fact that whitespace between elements may or may not be significant.

Use lexiw when you want encoding audit on XML documents to fail loudly in CI instead of quietly in production.

Encoding audit checks for XML documents (typescript, single file, no dependencies)

## Quick start

```sh
npx lexiw sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- An XML declaration's encoding must match the actual bytes.
- External entities can read local files if the parser resolves them (XXE).
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken elements; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Attribute order is not significant, so canonical form needs sorting. Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes. External entities can read local files if the parser resolves them (XXE). Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[FIXABLE] lexiw element=1 attribute order is not significant, so canonical form needs 
[FIXABLE] lexiw element=2 whitespace between elements may or may not be significant
[FIXABLE] lexiw element=3 CDATA sections and escaped text are equivalent after parsing
[WARN] lexiw element=4 an XML declaration's encoding must match the actual bytes
[WARN] lexiw element=5 external entities can read local files if the parser resolve
[OK] lexiw element=6 namespace prefixes are arbitrary; only the URI identifies th
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lexiw only handles encoding audit for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
