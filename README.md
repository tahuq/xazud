# nesiv

This repository holds nesiv, a dependency-free Python helper that makes row summary on CSV files predictable.

nesiv: compact csv utility for row summary (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
python -m nesiv input.csv
```

Or from code:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: numeric-looking IDs lose leading zeros when opened in spreadsheets, and empty trailing columns change the field count per row.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Mixed line endings appear when files are concatenated.
- Excel adds a BOM and may use semicolons in some locales.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## FAQ

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Numeric-looking IDs lose leading zeros when opened in spreadsheets. Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common. Mixed line endings appear when files are concatenated. Excel adds a BOM and may use semicolons in some locales. Header names often differ only in case, spaces or punctuation.

## Example report

```
nesiv: row 1: fix - numeric-looking IDs lose leading zeros when opened in spread
nesiv: row 2: ok - empty trailing columns change the field count per row
nesiv: row 3: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
nesiv: row 4: fix - mixed line endings appear when files are concatenated
nesiv: row 5: ok - Excel adds a BOM and may use semicolons in some locales
nesiv: row 6: ok - header names often differ only in case, spaces or punctuatio
nesiv: row 7: fix - numeric-looking IDs lose leading zeros when opened in spread
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
