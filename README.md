# gebax

This repository holds gebax, a dependency-free Python helper that makes index guard on SQL statements predictable.

gebax: compact sql utility for index guard (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, string literals may contain semicolons. Second, NULL comparisons need IS NULL, not =.

## Usage

```sh
python -m gebax input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Comments can hide parts of a statement from naive splitters.
- Keywords are case-insensitive but identifiers may not be.
- A trailing semicolon is optional in some clients and required in others.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N statements |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed statement; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

String literals may contain semicolons. NULL comparisons need IS NULL, not =. Comments can hide parts of a statement from naive splitters. Keywords are case-insensitive but identifiers may not be. A trailing semicolon is optional in some clients and required in others. Identifier quoting differs between dialects (double quotes, backticks, brackets).

## Example report

```
gebax: statement 1: ok - string literals may contain semicolons
gebax: statement 2: fix - NULL comparisons need IS NULL, not =
gebax: statement 3: warn - comments can hide parts of a statement from naive splitters
gebax: statement 4: fix - keywords are case-insensitive but identifiers may not be
gebax: statement 5: ok - a trailing semicolon is optional in some clients and require
gebax: statement 6: warn - identifier quoting differs between dialects (double quotes, 
gebax: statement 7: ok - string literals may contain semicolons
gebax: statement 8: warn - NULL comparisons need IS NULL, not =
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
