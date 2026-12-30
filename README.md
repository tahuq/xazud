# tosac

This repository holds tosac, a dependency-free TypeScript helper that makes excerpt audit on Markdown files predictable.

tosac: compact md utility for excerpt audit (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Second, fenced code blocks can use backticks or tildes, and the fence length matters.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx tosac input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- Heading anchors differ between renderers when titles contain punctuation or emoji.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- HTML blocks inside Markdown switch the parser into a different mode.
- Trailing double spaces create hard line breaks that editors often strip.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.


## Limitations

It does not try to repair every malformed file; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Fenced code blocks can use backticks or tildes, and the fence length matters. Heading anchors differ between renderers when titles contain punctuation or emoji. Setext headings (underlined with === or ---) are easy to miss with a regex. HTML blocks inside Markdown switch the parser into a different mode. Trailing double spaces create hard line breaks that editors often strip.

## Example report

```
tosac: file 1: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
tosac: file 2: ok - fenced code blocks can use backticks or tildes, and the fenc
tosac: file 3: warn - heading anchors differ between renderers when titles contain
tosac: file 4: ok - setext headings (underlined with === or ---) are easy to mis
tosac: file 5: ok - HTML blocks inside Markdown switch the parser into a differe
tosac: file 6: ok - trailing double spaces create hard line breaks that editors 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
