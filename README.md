# zawuc

zawuc validates HTML pages for button diff and reports problems in a stable, sortable format.

Button diff checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Heading levels are often skipped, which hurts navigation for screen readers. That alone justifies a check. Add the fact that relative links resolve against the base element when one is present.

## Quick start

```sh
npx zawuc sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.
- Browsers repair broken markup differently than strict parsers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N pages |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Heading levels are often skipped, which hurts navigation for screen readers. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page.

## Example run

```
[OK] zawuc page=1 heading levels are often skipped, which hurts navigation for
[OK] zawuc page=2 relative links resolve against the base element when one is 
[OK] zawuc page=3 the lang attribute affects hyphenation and screen reader voi
[OK] zawuc page=4 inline event handlers block a strict content security policy
[FIXABLE] zawuc page=5 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zawuc only handles button diff for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest page that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
