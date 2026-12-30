# kurut

kurut exists because meta lint on HTML pages kept going wrong in our scripts.

Meta lint checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: browsers repair broken markup differently than strict parsers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx kurut sample.html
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
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N pages |

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Relative links resolve against the base element when one is present.
- Heading levels are often skipped, which hurts navigation for screen readers.
- Inline event handlers block a strict content security policy.

## Common questions

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy.

## Example run

```
[FIXABLE] kurut page=1 a canonical link only helps when it points to a reachable pa
[OK] kurut page=2 browsers repair broken markup differently than strict parser
[FIXABLE] kurut page=3 the lang attribute affects hyphenation and screen reader voi
[OK] kurut page=4 relative links resolve against the base element when one is 
[WARN] kurut page=5 heading levels are often skipped, which hurts navigation for
[OK] kurut page=6 inline event handlers block a strict content security policy
[OK] kurut page=7 a canonical link only helps when it points to a reachable pa
[WARN] kurut page=8 browsers repair broken markup differently than strict parser
[OK] kurut page=9 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
