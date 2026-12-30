# pupaz

This repository holds pupaz, a dependency-free Python helper that makes col sort on CSV files predictable.

pupaz: compact csv utility for col sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because RFC 4180 is followed loosely; quoted newlines inside fields are common. A related trap is that mixed line endings appear when files are concatenated.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m pupaz input.csv
```

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N rows |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Header names often differ only in case, spaces or punctuation.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

RFC 4180 is followed loosely; quoted newlines inside fields are common. Mixed line endings appear when files are concatenated. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row.

## Example report

```
pupaz: row 1: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
pupaz: row 2: warn - mixed line endings appear when files are concatenated
pupaz: row 3: ok - Excel adds a BOM and may use semicolons in some locales
pupaz: row 4: ok - numeric-looking IDs lose leading zeros when opened in spread
pupaz: row 5: fix - header names often differ only in case, spaces or punctuatio
pupaz: row 6: ok - empty trailing columns change the field count per row
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
