# mipis

This repository holds mipis, a dependency-free Python helper that makes seq sort on SQL statements predictable.

mipis: compact sql utility for seq sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m mipis input.sql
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
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: NULL comparisons need IS NULL, not =, and a trailing semicolon is optional in some clients and required in others.

## Edge cases it handles

- Keywords are case-insensitive but identifiers may not be.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.

## FAQ

**What about very large inputs?**
It streams statements where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others. Keywords are case-insensitive but identifiers may not be. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. Comments can hide parts of a statement from naive splitters.

## Example report

```
mipis: statement 1: ok - NULL comparisons need IS NULL, not =
mipis: statement 2: ok - a trailing semicolon is optional in some clients and require
mipis: statement 3: ok - keywords are case-insensitive but identifiers may not be
mipis: statement 4: warn - identifier quoting differs between dialects (double quotes, 
mipis: statement 5: ok - string literals may contain semicolons
mipis: statement 6: ok - comments can hide parts of a statement from naive splitters
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
