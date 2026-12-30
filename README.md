# bicum

bicum grew out of a script I kept copying between projects to handle wal map in SQL statements.

bicum: compact sql utility for wal map (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m bicum input.sql
```

Or from code:

```python
from main import run

status = run(["--report", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N statements |
| `--fix` | write a corrected copy next to the input |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: comments can hide parts of a statement from naive splitters, and NULL comparisons need IS NULL, not =.

## Edge cases it handles

- A trailing semicolon is optional in some clients and required in others.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.
- Keywords are case-insensitive but identifiers may not be.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Comments can hide parts of a statement from naive splitters. NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. Keywords are case-insensitive but identifiers may not be.

## Example report

```
bicum: statement 1: fix - comments can hide parts of a statement from naive splitters
bicum: statement 2: ok - NULL comparisons need IS NULL, not =
bicum: statement 3: warn - a trailing semicolon is optional in some clients and require
bicum: statement 4: ok - identifier quoting differs between dialects (double quotes, 
bicum: statement 5: warn - string literals may contain semicolons
bicum: statement 6: ok - keywords are case-insensitive but identifiers may not be
bicum: statement 7: warn - comments can hide parts of a statement from naive splitters
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
