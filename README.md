# gilis

This repository holds gilis, a dependency-free Python helper that makes trigger report on SQL statements predictable.

gilis: compact sql utility for trigger report (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: identifier quoting differs between dialects (double quotes, backticks, brackets), and a trailing semicolon is optional in some clients and required in others.

## Usage

```sh
python -m gilis input.sql
```

Or from code:

```python
from main import run

status = run(["--report", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- String literals may contain semicolons.
- Comments can hide parts of a statement from naive splitters.
- NULL comparisons need IS NULL, not =.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N statements |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Identifier quoting differs between dialects (double quotes, backticks, brackets). A trailing semicolon is optional in some clients and required in others. String literals may contain semicolons. Comments can hide parts of a statement from naive splitters. NULL comparisons need IS NULL, not =. Keywords are case-insensitive but identifiers may not be.

## Example report

```
gilis: statement 1: warn - identifier quoting differs between dialects (double quotes, 
gilis: statement 2: warn - a trailing semicolon is optional in some clients and require
gilis: statement 3: ok - string literals may contain semicolons
gilis: statement 4: ok - comments can hide parts of a statement from naive splitters
gilis: statement 5: warn - NULL comparisons need IS NULL, not =
gilis: statement 6: warn - keywords are case-insensitive but identifiers may not be
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

gilis only handles trigger report for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
