# fixiz

This repository holds fixiz, a dependency-free Python helper that makes bom report on CSV files predictable.

fixiz: compact csv utility for bom report (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, Excel adds a BOM and may use semicolons in some locales. Second, numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Usage

```sh
python -m fixiz input.csv
```

Or from code:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Header names often differ only in case, spaces or punctuation.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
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
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N rows |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Header names often differ only in case, spaces or punctuation. RFC 4180 is followed loosely; quoted newlines inside fields are common. Empty trailing columns change the field count per row. Mixed line endings appear when files are concatenated.

## Example report

```
fixiz: row 1: fix - Excel adds a BOM and may use semicolons in some locales
fixiz: row 2: fix - numeric-looking IDs lose leading zeros when opened in spread
fixiz: row 3: warn - header names often differ only in case, spaces or punctuatio
fixiz: row 4: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
fixiz: row 5: fix - empty trailing columns change the field count per row
fixiz: row 6: fix - mixed line endings appear when files are concatenated
fixiz: row 7: ok - Excel adds a BOM and may use semicolons in some locales
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

fixiz only handles bom report for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
