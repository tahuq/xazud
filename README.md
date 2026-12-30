# miseg

This repository holds miseg, a dependency-free TypeScript helper that makes journal fix on SQL statements predictable.

miseg: compact sql utility for journal fix (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx miseg input.sql
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.sql"]);
console.log(status);
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N statements |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because identifier quoting differs between dialects (double quotes, backticks, brackets). A related trap is that keywords are case-insensitive but identifiers may not be.

## Edge cases it handles

- NULL comparisons need IS NULL, not =.
- Comments can hide parts of a statement from naive splitters.
- A trailing semicolon is optional in some clients and required in others.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Identifier quoting differs between dialects (double quotes, backticks, brackets). Keywords are case-insensitive but identifiers may not be. NULL comparisons need IS NULL, not =. Comments can hide parts of a statement from naive splitters. A trailing semicolon is optional in some clients and required in others. String literals may contain semicolons.

## Example report

```
miseg: statement 1: fix - identifier quoting differs between dialects (double quotes, 
miseg: statement 2: ok - keywords are case-insensitive but identifiers may not be
miseg: statement 3: warn - NULL comparisons need IS NULL, not =
miseg: statement 4: fix - comments can hide parts of a statement from naive splitters
miseg: statement 5: ok - a trailing semicolon is optional in some clients and require
miseg: statement 6: ok - string literals may contain semicolons
miseg: statement 7: warn - identifier quoting differs between dialects (double quotes, 
miseg: statement 8: ok - keywords are case-insensitive but identifiers may not be
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
