404: Not Found

# qugax

qugax grew out of a script I kept copying between projects to handle dup map in CSV files.

qugax: compact csv utility for dup map (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, Excel adds a BOM and may use semicolons in some locales. Second, mixed line endings appear when files are concatenated.

## Usage

```sh
python -m qugax input.csv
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
- Header names often differ only in case, spaces or punctuation.
- Empty trailing columns change the field count per row.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N rows |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
qugax: row 1: warn - Excel adds a BOM and may use semicolons in some locales
qugax: row 2: warn - mixed line endings appear when files are concatenated
qugax: row 3: fix - numeric-looking IDs lose leading zeros when opened in spread
qugax: row 4: warn - header names often differ only in case, spaces or punctuatio
qugax: row 5: fix - empty trailing columns change the field count per row
qugax: row 6: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
qugax: row 7: warn - Excel adds a BOM and may use semicolons in some locales
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

qugax only handles dup map for CSV files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
