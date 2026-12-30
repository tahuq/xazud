# revew

revew is a small Python tool for pragma stats on SQL statements: it reads input, reports what it finds, and exits with a clear status code.

revew: compact sql utility for pragma stats (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
python -m revew input.sql
```

Or from code:

```python
from main import run

status = run(["--report", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, identifier quoting differs between dialects (double quotes, backticks, brackets). Second, string literals may contain semicolons.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Keywords are case-insensitive but identifiers may not be.
- Comments can hide parts of a statement from naive splitters.
- NULL comparisons need IS NULL, not =.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N statements |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed statement; it reports what it cannot handle.

## FAQ

**What about very large inputs?**
It streams statements where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. Keywords are case-insensitive but identifiers may not be. Comments can hide parts of a statement from naive splitters. NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others.

## Example report

```
revew: statement 1: warn - identifier quoting differs between dialects (double quotes, 
revew: statement 2: warn - string literals may contain semicolons
revew: statement 3: ok - keywords are case-insensitive but identifiers may not be
revew: statement 4: warn - comments can hide parts of a statement from naive splitters
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

revew only handles pragma stats for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
