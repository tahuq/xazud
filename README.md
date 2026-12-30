# hiheg

hiheg grew out of a script I kept copying between projects to handle idx guard in SQL statements.

hiheg: compact sql utility for idx guard (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because identifier quoting differs between dialects (double quotes, backticks, brackets). A related trap is that a trailing semicolon is optional in some clients and required in others.

## Usage

```sh
python -m hiheg input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- NULL comparisons need IS NULL, not =.
- Keywords are case-insensitive but identifiers may not be.
- Comments can hide parts of a statement from naive splitters.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N statements |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Identifier quoting differs between dialects (double quotes, backticks, brackets). A trailing semicolon is optional in some clients and required in others. NULL comparisons need IS NULL, not =. Keywords are case-insensitive but identifiers may not be. Comments can hide parts of a statement from naive splitters. String literals may contain semicolons.

## Example report

```
hiheg: statement 1: ok - identifier quoting differs between dialects (double quotes, 
hiheg: statement 2: warn - a trailing semicolon is optional in some clients and require
hiheg: statement 3: fix - NULL comparisons need IS NULL, not =
hiheg: statement 4: ok - keywords are case-insensitive but identifiers may not be
hiheg: statement 5: warn - comments can hide parts of a statement from naive splitters
hiheg: statement 6: ok - string literals may contain semicolons
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

hiheg only handles idx guard for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
