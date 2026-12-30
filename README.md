# lacek

lacek exists because meta sort on HTML pages kept going wrong in our scripts.

Meta sort checks for HTML pages (typescript, single file, no dependencies)

## The problem

What goes wrong in practice: relative links resolve against the base element when one is present; and separately, heading levels are often skipped, which hurts navigation for screen readers.

## Quick start

```sh
npx lacek sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Browsers repair broken markup differently than strict parsers.
- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.
- A canonical link only helps when it points to a reachable page.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N pages |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. A canonical link only helps when it points to a reachable page.

## Example run

```
[FIXABLE] lacek page=1 relative links resolve against the base element when one is 
[WARN] lacek page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] lacek page=3 browsers repair broken markup differently than strict parser
[FIXABLE] lacek page=4 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] lacek page=5 inline event handlers block a strict content security policy
[WARN] lacek page=6 a canonical link only helps when it points to a reachable pa
[WARN] lacek page=7 relative links resolve against the base element when one is 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lacek only handles meta sort for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
