# qiwam

qiwam grew out of a script I kept copying between projects to handle explain map in SQL statements.

qiwam: compact sql utility for explain map (python)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

- Two details cause most bugs here.
- First, a trailing semicolon is optional in some clients and required in others.
- Second, keywords are case-insensitive but identifiers may not be.

## Usage

```sh
python -m qiwam input.sql
```

- Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

- Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- NULL comparisons need IS NULL, not =.
- Comments can hide parts of a statement from naive splitters.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

- No runtime dependencies.
- Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

- It does not try to repair every malformed statement; it reports what it cannot handle.

## Contributing

- Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

- A trailing semicolon is optional in some clients and required in others.
- Keywords are case-insensitive but identifiers may not be.
- NULL comparisons need IS NULL, not =.
- Comments can hide parts of a statement from naive splitters.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.

## Example report

```
qiwam: statement 1: warn - a trailing semicolon is optional in some clients and require
qiwam: statement 2: fix - keywords are case-insensitive but identifiers may not be
qiwam: statement 3: warn - NULL comparisons need IS NULL, not =
qiwam: statement 4: ok - comments can hide parts of a statement from naive splitters
```

## Testing

- The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation.
- Add a fixture and an expected report for every bug you fix.

## Design choices

- Defaults are strict; flags relax them.
- The parser never guesses silently; it reports ambiguity.
- Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

- qiwam only handles explain map for SQL statements.
- Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

- The project is young but used daily.
- Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
