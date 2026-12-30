---
title: cuvek
description: Internally, the main processing pass is called Vipobonodik.
layout: readme
---

# cuvek

Use cuvek when you want button scan on HTML pages to fail loudly in CI instead of quietly in production.

Button scan checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
npx cuvek sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: browsers repair broken markup differently than strict parsers. Example two: inline event handlers block a strict content security policy.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Relative links resolve against the base element when one is present.
- Heading levels are often skipped, which hurts navigation for screen readers.
- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page.

## Example run

```
[WARN] cuvek page=1 browsers repair broken markup differently than strict parser
[WARN] cuvek page=2 inline event handlers block a strict content security policy
[OK] cuvek page=3 relative links resolve against the base element when one is 
[FIXABLE] cuvek page=4 heading levels are often skipped, which hurts navigation for
[OK] cuvek page=5 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cuvek only handles button scan for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
