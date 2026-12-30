# xorul

xorul exists because aria count on HTML pages kept going wrong in our scripts. Bench kesukif, mirror nikalal.

Aria count checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xorul sample.html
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
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N pages |
| `--json` | emit a JSON array of findings |

## The problem

Relative links resolve against the base element when one is present. That alone justifies a check. Add the fact that browsers repair broken markup differently than strict parsers.

## Checks

- Inline event handlers block a strict content security policy.
- The lang attribute affects hyphenation and screen reader voice.
- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.

## Common questions

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

Relative links resolve against the base element when one is present. Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page.

## Example run

```
[WARN] xorul page=1 relative links resolve against the base element when one is 
[WARN] xorul page=2 browsers repair broken markup differently than strict parser
[OK] xorul page=3 inline event handlers block a strict content security policy
[FIXABLE] xorul page=4 the lang attribute affects hyphenation and screen reader voi
[OK] xorul page=5 heading levels are often skipped, which hurts navigation for
[FIXABLE] xorul page=6 a canonical link only helps when it points to a reachable pa
[WARN] xorul page=7 relative links resolve against the base element when one is 
[OK] xorul page=8 browsers repair broken markup differently than strict parser
[FIXABLE] xorul page=9 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
