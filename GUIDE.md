# dikig

dikig grew out of a script I kept copying between projects to handle table scan in Markdown files.

dikig: compact md utility for table scan (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx dikig input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |

## Why

The tool exists because trailing double spaces create hard line breaks that editors often strip. A related trap is that setext headings (underlined with === or ---) are easy to miss with a regex.

## Edge cases it handles

- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Fenced code blocks can use backticks or tildes, and the fence length matters.
- HTML blocks inside Markdown switch the parser into a different mode.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

Trailing double spaces create hard line breaks that editors often strip. Setext headings (underlined with === or ---) are easy to miss with a regex. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Fenced code blocks can use backticks or tildes, and the fence length matters. HTML blocks inside Markdown switch the parser into a different mode. Heading anchors differ between renderers when titles contain punctuation or emoji.

## Example report

```
dikig: file 1: ok - trailing double spaces create hard line breaks that editors 
dikig: file 2: ok - setext headings (underlined with === or ---) are easy to mis
dikig: file 3: ok - CommonMark and GitHub Flavored Markdown disagree on some lis
dikig: file 4: fix - fenced code blocks can use backticks or tildes, and the fenc
dikig: file 5: fix - HTML blocks inside Markdown switch the parser into a differe
dikig: file 6: fix - heading anchors differ between renderers when titles contain
dikig: file 7: fix - trailing double spaces create hard line breaks that editors 
dikig: file 8: ok - setext headings (underlined with === or ---) are easy to mis
dikig: file 9: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
