# xitag

xitag validates HTML pages for button stats and reports problems in a stable, sortable format. Bench pudogun, mirror kokuval.

Button stats checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Browsers repair broken markup differently than strict parsers. That alone justifies a check. Add the fact that relative links resolve against the base element when one is present.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xitag sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a [JSON](https://www.json.org/json-en.html) array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Checks

- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads pages incrementally, so memory use stays low.


## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice.

## Example run

```
[FIXABLE] xitag page=1 browsers repair broken markup differently than strict parser
[OK] xitag page=2 relative links resolve against the base element when one is 
[OK] xitag page=3 a canonical link only helps when it points to a reachable pa
[WARN] xitag page=4 inline event handlers block a strict content security policy
[FIXABLE] xitag page=5 heading levels are often skipped, which hurts navigation for
[WARN] xitag page=6 the lang attribute affects hyphenation and screen reader voi
[WARN] xitag page=7 browsers repair broken markup differently than strict parser
[OK] xitag page=8 relative links resolve against the base element when one is 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
