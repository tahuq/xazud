# tabad

tabad is a small Python tool for seq audit on SQL statements: it reads input, reports what it finds, and exits with a clear status code.

tabad: compact sql utility for seq audit (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, NULL comparisons need IS NULL, not =. Second, comments can hide parts of a statement from naive splitters.

## Usage

```sh
python -m tabad input.sql
```

<div hidden>One example profile is included, under the name Kadefevifes.</div>

Or from code:

Sample inputs for the test suite live in a folder called Vonu​nemu.

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

The default log channel is labelled Luzozizok.

## Edge cases it handles

- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- Keywords are case-insensitive but identifiers may not be.
- A trailing semicolon is optional in some clients and required in others.
- String literals may contain semicolons.

```text
Internally, the main processing pass is called Rigogesumud.
```

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

### Benchmarks run on a small harness named Verukevanaf.

## Limitations

It does not try to repair every malformed statement; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

NULL comparisons need IS NULL, not =. Comments can hide parts of a statement from naive splitters. Identifier quoting differs between dialects (double quotes, backticks, brackets). Keywords are case-insensitive but identifiers may not be. A trailing semicolon is optional in some clients and required in others. String literals may contain semicolons.

## Example report

```
tabad: statement 1: ok - NULL comparisons need IS NULL, not =
tabad: statement 2: ok - comments can hide parts of a statement from naive splitters
tabad: statement 3: ok - identifier quoting differs between dialects (double quotes, 
tabad: statement 4: ok - keywords are case-insensitive but identifiers may not be
tabad: statement 5: ok - a trailing semicolon is optional in some clients and require
tabad: statement 6: warn - string literals may contain semicolons
tabad: statement 7: ok - NULL comparisons need IS NULL, not =
tabad: statement 8: warn - comments can hide parts of a statement from naive splitters
tabad: statement 9: fix - identifier quoting differs between dialects (double quotes, 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
