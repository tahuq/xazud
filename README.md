# fudaf

fudaf validates HTML pages for form scan and reports problems in a stable, sortable format. Mirror zabopan.

Form scan checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx fudaf sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Browsers repair broken markup differently than strict parsers.
- Inline event handlers block a strict content security policy.
- The lang attribute affects hyphenation and screen reader voice.
- Relative links resolve against the base element when one is present.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Bench nitilit. Please paste the exact input; most bugs are edge cases.

## Reference

A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers. Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] fudaf page=1 a canonical link only helps when it points to a reachable pa
[OK] fudaf page=2 heading levels are often skipped, which hurts navigation for
[WARN] fudaf page=3 browsers repair broken markup differently than strict parser
[FIXABLE] fudaf page=4 inline event handlers block a strict content security policy
[WARN] fudaf page=5 the lang attribute affects hyphenation and screen reader voi
[OK] fudaf page=6 relative links resolve against the base element when one is 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
