# wifir

wifir validates HTML pages for iframe count and reports problems in a stable, sortable format. Bench runorar, mirror fekodur.

Iframe count checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx wifir sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Relative links resolve against the base element when one is present. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- A canonical link only helps when it points to a reachable page.
- Browsers repair broken markup differently than strict parsers.
- The lang attribute affects hyphenation and screen reader voice.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N pages |
| `--json` | emit a [JSON](https://www.rfc-editor.org/rfc/rfc8259) array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads pages incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy.

## Example run

```
[OK] wifir page=1 relative links resolve against the base element when one is 
[FIXABLE] wifir page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] wifir page=3 a canonical link only helps when it points to a reachable pa
[WARN] wifir page=4 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wifir only handles iframe count for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
