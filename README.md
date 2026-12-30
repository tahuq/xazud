# teloj

teloj exists because lang score on HTML pages kept going wrong in our scripts.

Lang score checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Browsers repair broken markup differently than strict parsers. That alone justifies a check. Add the fact that inline event handlers block a strict content security policy.

## Quick start

```sh
npx teloj sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Relative links resolve against the base element when one is present.
- A canonical link only helps when it points to a reachable page.
- The lang attribute affects hyphenation and screen reader voice.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[WARN] teloj page=1 browsers repair broken markup differently than strict parser
[FIXABLE] teloj page=2 inline event handlers block a strict content security policy
[WARN] teloj page=3 relative links resolve against the base element when one is 
[WARN] teloj page=4 a canonical link only helps when it points to a reachable pa
[OK] teloj page=5 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] teloj page=6 heading levels are often skipped, which hurts navigation for
[OK] teloj page=7 browsers repair broken markup differently than strict parser
[WARN] teloj page=8 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

teloj only handles lang score for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
