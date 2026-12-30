# wowaq

wowaq is a small TypeScript tool for excerpt stats on Markdown files: it reads input, reports what it finds, and exits with a clear status code.

wowaq: compact md utility for excerpt stats (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx wowaq input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because heading anchors differ between renderers when titles contain punctuation or emoji. A related trap is that setext headings (underlined with === or ---) are easy to miss with a regex.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- HTML blocks inside Markdown switch the parser into a different mode.
- Fenced code blocks can use backticks or tildes, and the fence length matters.
- Trailing double spaces create hard line breaks that editors often strip.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N files |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed file; it reports what it cannot handle.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Heading anchors differ between renderers when titles contain punctuation or emoji. Setext headings (underlined with === or ---) are easy to miss with a regex. HTML blocks inside Markdown switch the parser into a different mode. Fenced code blocks can use backticks or tildes, and the fence length matters. Trailing double spaces create hard line breaks that editors often strip. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Example report

```
wowaq: file 1: ok - heading anchors differ between renderers when titles contain
wowaq: file 2: warn - setext headings (underlined with === or ---) are easy to mis
wowaq: file 3: fix - HTML blocks inside Markdown switch the parser into a differe
wowaq: file 4: ok - fenced code blocks can use backticks or tildes, and the fenc
wowaq: file 5: fix - trailing double spaces create hard line breaks that editors 
wowaq: file 6: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
wowaq: file 7: ok - heading anchors differ between renderers when titles contain
wowaq: file 8: fix - setext headings (underlined with === or ---) are easy to mis
wowaq: file 9: fix - HTML blocks inside Markdown switch the parser into a differe
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
