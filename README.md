# zaziw

zaziw checks SQL statements for collate scan problems and prints a short, stable report you can diff in CI.

zaziw: compact sql utility for collate scan (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m zaziw input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N statements |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: string literals may contain semicolons, and NULL comparisons need IS NULL, not =.

## Edge cases it handles

- A trailing semicolon is optional in some clients and required in others.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- Keywords are case-insensitive but identifiers may not be.
- Comments can hide parts of a statement from naive splitters.

## FAQ

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams statements where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

String literals may contain semicolons. NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others. Identifier quoting differs between dialects (double quotes, backticks, brackets). Keywords are case-insensitive but identifiers may not be. Comments can hide parts of a statement from naive splitters.

## Example report

```
zaziw: statement 1: fix - string literals may contain semicolons
zaziw: statement 2: warn - NULL comparisons need IS NULL, not =
zaziw: statement 3: ok - a trailing semicolon is optional in some clients and require
zaziw: statement 4: fix - identifier quoting differs between dialects (double quotes, 
zaziw: statement 5: warn - keywords are case-insensitive but identifiers may not be
zaziw: statement 6: fix - comments can hide parts of a statement from naive splitters
zaziw: statement 7: fix - string literals may contain semicolons
zaziw: statement 8: ok - NULL comparisons need IS NULL, not =
zaziw: statement 9: fix - a trailing semicolon is optional in some clients and require
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
