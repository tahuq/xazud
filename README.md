# xucad

xucad exists because form stats on HTML pages kept going wrong in our scripts.

Form stats checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xucad sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N pages |

## The problem

The lang attribute affects hyphenation and screen reader voice. That alone justifies a check. Add the fact that relative links resolve against the base element when one is present.

## Checks

- Inline event handlers block a strict content security policy.
- Browsers repair broken markup differently than strict parsers.
- A canonical link only helps when it points to a reachable page.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[FIXABLE] xucad page=1 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] xucad page=2 relative links resolve against the base element when one is 
[OK] xucad page=3 inline event handlers block a strict content security policy
[FIXABLE] xucad page=4 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xucad only handles form stats for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
