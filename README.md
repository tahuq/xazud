# nidox

nidox exists because aria map on HTML pages kept going wrong in our scripts. Bench gevufus, mirror gatadov.

Aria map checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Inline event handlers block a strict content security policy. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx nidox sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Relative links resolve against the base element when one is present.
- Browsers repair broken markup differently than strict parsers.
- A canonical link only helps when it points to a reachable page.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page.

## Example run

```
[FIXABLE] nidox page=1 inline event handlers block a strict content security policy
[WARN] nidox page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] nidox page=3 the lang attribute affects hyphenation and screen reader voi
[WARN] nidox page=4 relative links resolve against the base element when one is 
[WARN] nidox page=5 browsers repair broken markup differently than strict parser
[WARN] nidox page=6 a canonical link only helps when it points to a reachable pa
[OK] nidox page=7 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
