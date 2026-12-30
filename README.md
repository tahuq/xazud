# lexam

lexam exists because canonical map on HTML pages kept going wrong in our scripts.

Canonical map checks for HTML pages (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx lexam sample.html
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
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |

## The problem

Browsers repair broken markup differently than strict parsers. That alone justifies a check. Add the fact that the lang attribute affects hyphenation and screen reader voice.

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.
- Relative links resolve against the base element when one is present.

## Common questions

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] lexam page=1 browsers repair broken markup differently than strict parser
[OK] lexam page=2 the lang attribute affects hyphenation and screen reader voi
[OK] lexam page=3 heading levels are often skipped, which hurts navigation for
[FIXABLE] lexam page=4 a canonical link only helps when it points to a reachable pa
[OK] lexam page=5 inline event handlers block a strict content security policy
[FIXABLE] lexam page=6 relative links resolve against the base element when one is 
[WARN] lexam page=7 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
