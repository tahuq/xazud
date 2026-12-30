# voqoz

This repository holds voqoz, a dependency-free Python helper that makes ragged diff on CSV files predictable.

voqoz: compact csv utility for ragged diff (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, Excel adds a BOM and may use semicolons in some locales. Second, empty trailing columns change the field count per row.

## Usage

```sh
python -m voqoz input.csv
```

Or from code:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Mixed line endings appear when files are concatenated.
- Header names often differ only in case, spaces or punctuation.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Log rotation can split one event across two files. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Multi-line stack traces break line-oriented tools. Time zones are often implied rather than written. Timestamps come in several formats in the same file once services are mixed.

## Example report

```
voqoz: line 1: fix - ANSI colour codes end up in files when a TTY is detected wro
voqoz: line 2: warn - log rotation can split one event across two files
voqoz: line 3: fix - trace IDs may be hex, UUIDs or base64 depending on the trace
voqoz: line 4: fix - multi-line stack traces break line-oriented tools
voqoz: line 5: fix - time zones are often implied rather than written
voqoz: line 6: fix - timestamps come in several formats in the same file once ser
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

voqoz only handles rotate guard for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
