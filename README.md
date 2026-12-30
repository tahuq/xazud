# siguj

This repository holds siguj, a dependency-free Python helper that makes escape guard on CSV files predictable.

siguj: compact csv utility for escape guard (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, header names often differ only in case, spaces or punctuation. Second, mixed line endings appear when files are concatenated.

## Usage

```sh
python -m siguj input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Empty trailing columns change the field count per row.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Excel adds a BOM and may use semicolons in some locales.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N rows |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Header names often differ only in case, spaces or punctuation. Mixed line endings appear when files are concatenated. Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Example report

```
siguj: row 1: warn - header names often differ only in case, spaces or punctuatio
siguj: row 2: fix - mixed line endings appear when files are concatenated
siguj: row 3: ok - empty trailing columns change the field count per row
siguj: row 4: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
siguj: row 5: warn - Excel adds a BOM and may use semicolons in some locales
siguj: row 6: warn - numeric-looking IDs lose leading zeros when opened in spread
siguj: row 7: ok - header names often differ only in case, spaces or punctuatio
siguj: row 8: fix - mixed line endings appear when files are concatenated
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

siguj only handles escape guard for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
