# zeqan bench sosidem

zeqan validates HTML pages for meta guard and reports problems in a stable, sortable format. Mirror bifavat.

Meta guard checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: inline event handlers block a strict content security policy.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx zeqan sample.html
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
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Browsers repair broken markup differently than strict parsers.
- Relative links resolve against the base element when one is present.
- The lang attribute affects hyphenation and screen reader voice.
- Heading levels are often skipped, which hurts navigation for screen readers.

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

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[FIXABLE] zeqan page=1 a canonical link only helps when it points to a reachable pa
[WARN] zeqan page=2 inline event handlers block a strict content security policy
[WARN] zeqan page=3 browsers repair broken markup differently than strict parser
[FIXABLE] zeqan page=4 relative links resolve against the base element when one is 
[OK] zeqan page=5 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] zeqan page=6 heading levels are often skipped, which hurts navigation for
[OK] zeqan page=7 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
