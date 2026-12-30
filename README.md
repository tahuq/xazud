# kemim

kemim is a small TypeScript project for frontmatter guard on Markdown files: it reads input, reports what it finds, and exits with a clear status code.

kemim: compact md project for frontmatter guard (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx kemim input.md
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
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: fenced code blocks can use backticks or tildes, and the fence length matters, and trailing double spaces create hard line breaks that editors often strip.

## Edge cases it handles

- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- Heading anchors differ between renderers when titles contain punctuation or emoji.
- HTML blocks inside Markdown switch the parser into a different mode.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Fenced code blocks can use backticks or tildes, and the fence length matters. Trailing double spaces create hard line breaks that editors often strip. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Setext headings (underlined with === or ---) are easy to miss with a regex. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode.

## Example report

```
kemim: file 1: ok - fenced code blocks can use backticks or tildes, and the fenc
kemim: file 2: fix - trailing double spaces create hard line breaks that editors 
kemim: file 3: warn - CommonMark and GitHub Flavored Markdown disagree on some lis
kemim: file 4: ok - setext headings (underlined with === or ---) are easy to mis
kemim: file 5: fix - heading anchors differ between renderers when titles contain
kemim: file 6: fix - HTML blocks inside Markdown switch the parser into a differe
kemim: file 7: warn - fenced code blocks can use backticks or tildes, and the fenc
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
