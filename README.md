# gihiz

gihiz validates HTML pages for iframe sort and reports problems in a stable, sortable format.

Iframe sort checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx gihiz sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Browsers repair broken markup differently than strict parsers. That alone justifies a check. Add the fact that relative links resolve against the base element when one is present.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- Inline event handlers block a strict content security policy.
- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page.

## Example run

```
[FIXABLE] gihiz page=1 browsers repair broken markup differently than strict parser
[OK] gihiz page=2 relative links resolve against the base element when one is 
[FIXABLE] gihiz page=3 heading levels are often skipped, which hurts navigation for
[FIXABLE] gihiz page=4 inline event handlers block a strict content security policy
[FIXABLE] gihiz page=5 the lang attribute affects hyphenation and screen reader voi
[WARN] gihiz page=6 a canonical link only helps when it points to a reachable pa
[OK] gihiz page=7 browsers repair broken markup differently than strict parser
[OK] gihiz page=8 relative links resolve against the base element when one is 
[FIXABLE] gihiz page=9 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
