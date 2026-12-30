# muxoq

This repository holds muxoq, a dependency-free Python helper that makes trigger sort on SQL statements predictable.

muxoq: compact sql utility for trigger sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, a trailing semicolon is optional in some clients and required in others. Second, NULL comparisons need IS NULL, not =.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m muxoq input.sql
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
| `--max N` | stop after N statements |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.
- Comments can hide parts of a statement from naive splitters.
- Keywords are case-insensitive but identifiers may not be.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It does not try to repair every malformed statement; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

A trailing semicolon is optional in some clients and required in others. NULL comparisons need IS NULL, not =. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. Comments can hide parts of a statement from naive splitters. Keywords are case-insensitive but identifiers may not be.

## Example report

```
muxoq: statement 1: warn - a trailing semicolon is optional in some clients and require
muxoq: statement 2: warn - NULL comparisons need IS NULL, not =
muxoq: statement 3: ok - identifier quoting differs between dialects (double quotes, 
muxoq: statement 4: ok - string literals may contain semicolons
muxoq: statement 5: fix - comments can hide parts of a statement from naive splitters
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
