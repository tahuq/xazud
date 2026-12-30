# kezuh

kezuh is a small Python tool for num map on CSV files: it reads input, reports what it finds, and exits with a clear status code.

kezuh: compact csv utility for num map (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: empty trailing columns change the field count per row, and Excel adds a BOM and may use semicolons in some locales.

## Usage

```sh
python -m kezuh input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Header names often differ only in case, spaces or punctuation.
- Mixed line endings appear when files are concatenated.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N rows |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Empty trailing columns change the field count per row. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common. Header names often differ only in case, spaces or punctuation. Mixed line endings appear when files are concatenated.

## Example report

```
kezuh: row 1: ok - empty trailing columns change the field count per row
kezuh: row 2: fix - Excel adds a BOM and may use semicolons in some locales
kezuh: row 3: warn - numeric-looking IDs lose leading zeros when opened in spread
kezuh: row 4: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
kezuh: row 5: ok - header names often differ only in case, spaces or punctuatio
kezuh: row 6: fix - mixed line endings appear when files are concatenated
kezuh: row 7: fix - empty trailing columns change the field count per row
kezuh: row 8: ok - Excel adds a BOM and may use semicolons in some locales
kezuh: row 9: fix - numeric-looking IDs lose leading zeros when opened in spread
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
