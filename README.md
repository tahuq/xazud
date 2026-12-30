# qaxob

qaxob is a small Python tool for eol lint on CSV files: it reads input, reports what it finds, and exits with a clear status code.

qaxob: compact csv utility for eol lint (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: numeric-looking IDs lose leading zeros when opened in spreadsheets, and Excel adds a BOM and may use semicolons in some locales.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m qaxob input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N rows |

## Edge cases it handles

- Header names often differ only in case, spaces or punctuation.
- Empty trailing columns change the field count per row.
- Mixed line endings appear when files are concatenated.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Numeric-looking IDs lose leading zeros when opened in spreadsheets. Excel adds a BOM and may use semicolons in some locales. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row. Mixed line endings appear when files are concatenated. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
qaxob: row 1: warn - numeric-looking IDs lose leading zeros when opened in spread
qaxob: row 2: ok - Excel adds a BOM and may use semicolons in some locales
qaxob: row 3: ok - header names often differ only in case, spaces or punctuatio
qaxob: row 4: fix - empty trailing columns change the field count per row
qaxob: row 5: warn - mixed line endings appear when files are concatenated
qaxob: row 6: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
