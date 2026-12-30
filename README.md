# dopop

dopop exists because srcset diff on HTML pages kept going wrong in our scripts.

Srcset diff checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx dopop sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: browsers repair broken markup differently than strict parsers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Relative links resolve against the base element when one is present.
- Inline event handlers block a strict content security policy.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Common questions

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[FIXABLE] dopop page=1 a canonical link only helps when it points to a reachable pa
[WARN] dopop page=2 browsers repair broken markup differently than strict parser
[WARN] dopop page=3 the lang attribute affects hyphenation and screen reader voi
[WARN] dopop page=4 relative links resolve against the base element when one is 
[FIXABLE] dopop page=5 inline event handlers block a strict content security policy
[WARN] dopop page=6 heading levels are often skipped, which hurts navigation for
[FIXABLE] dopop page=7 a canonical link only helps when it points to a reachable pa
[WARN] dopop page=8 browsers repair broken markup differently than strict parser
[FIXABLE] dopop page=9 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
