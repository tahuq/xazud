# pevuh

pevuh grew out of a script I kept copying between projects to handle header audit in CSV files.

pevuh: compact csv utility for header audit (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because numeric-looking IDs lose leading zeros when opened in spreadsheets. A related trap is that Excel adds a BOM and may use semicolons in some locales.

## Usage

```sh
python -m pevuh input.csv
```

Or from code:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Header names often differ only in case, spaces or punctuation.
- Empty trailing columns change the field count per row.
- Mixed line endings appear when files are concatenated.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Numeric-looking IDs lose leading zeros when opened in spreadsheets. Excel adds a BOM and may use semicolons in some locales. RFC 4180 is followed loosely; quoted newlines inside fields are common. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row. Mixed line endings appear when files are concatenated.

## Example report

```
pevuh: row 1: warn - numeric-looking IDs lose leading zeros when opened in spread
pevuh: row 2: fix - Excel adds a BOM and may use semicolons in some locales
pevuh: row 3: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
pevuh: row 4: fix - header names often differ only in case, spaces or punctuatio
pevuh: row 5: ok - empty trailing columns change the field count per row
pevuh: row 6: ok - mixed line endings appear when files are concatenated
pevuh: row 7: ok - numeric-looking IDs lose leading zeros when opened in spread
pevuh: row 8: fix - Excel adds a BOM and may use semicolons in some locales
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
