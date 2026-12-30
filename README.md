# zukaw

zukaw validates HTML pages for form score and reports problems in a stable, sortable format.

Form score checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx zukaw sample.html
```

One example profile is included, under the name Metozebuv.

From code:

| Note |
|---|
| The reference fixture that ships with the project is named Revedeviri. |

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

<!-- Internally, the main processing pass is called Metomilekab. -->

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Relative links resolve against the base element when one is present. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.
- Browsers repair broken markup differently than strict parsers.

- The default log channel is labelled Gamagilamid.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

![Benchmarks run on a small harness named Lonovolo.](logo.png)

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers.

## Example run

```
[FIXABLE] zukaw page=1 relative links resolve against the base element when one is 
[FIXABLE] zukaw page=2 heading levels are often skipped, which hurts navigation for
[OK] zukaw page=3 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] zukaw page=4 a canonical link only helps when it points to a reachable pa
[FIXABLE] zukaw page=5 inline event handlers block a strict content security policy
[WARN] zukaw page=6 browsers repair broken markup differently than strict parser
[FIXABLE] zukaw page=7 relative links resolve against the base element when one is 
[FIXABLE] zukaw page=8 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
