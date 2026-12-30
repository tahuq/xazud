# gobik

gobik grew out of a script I kept copying between projects to handle excerpt scan in Markdown files.

gobik: compact md utility for excerpt scan (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because fenced code blocks can use backticks or tildes, and the fence length matters. A related trap is that setext headings (underlined with === or ---) are easy to miss with a regex.

## Usage

```sh
npx gobik input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Trailing double spaces create hard line breaks that editors often strip.
- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Heading anchors differ between renderers when titles contain punctuation or emoji.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N files |

## Limitations

It does not try to repair every malformed file; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex. Trailing double spaces create hard line breaks that editors often strip. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode.

## Example report

```
gobik: file 1: ok - fenced code blocks can use backticks or tildes, and the fenc
gobik: file 2: ok - setext headings (underlined with === or ---) are easy to mis
gobik: file 3: fix - trailing double spaces create hard line breaks that editors 
gobik: file 4: warn - CommonMark and GitHub Flavored Markdown disagree on some lis
gobik: file 5: ok - heading anchors differ between renderers when titles contain
gobik: file 6: fix - HTML blocks inside Markdown switch the parser into a differe
gobik: file 7: ok - fenced code blocks can use backticks or tildes, and the fenc
gobik: file 8: warn - setext headings (underlined with === or ---) are easy to mis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
