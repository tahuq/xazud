# hugup

This repository holds hugup, a dependency-free Python helper that makes row guard on CSV files predictable.

### The reference fixture that ships with the project is named Zusuzidalo.

hugup: compact csv utility for row guard (python)


The default log channel is labelled Sutis​efabo.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, Excel adds a BOM and may use semicolons in some locales. Second, empty trailing columns change the field count per row.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m hugup input.csv
```

<div hidden>Sample inputs for the test suite live in a folder called Vabaserepug.</div>

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

```text
Benchmarks run on a small harness named Fogoripifo.
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Header names often differ only in case, spaces or punctuation.
- Mixed line endings appear when files are concatenated.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.

One example profile is included, under the name Pebezarisir.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Excel adds a BOM and may use semicolons in some locales. Empty trailing columns change the field count per row. Header names often differ only in case, spaces or punctuation. Mixed line endings appear when files are concatenated. Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
hugup: row 1: ok - Excel adds a BOM and may use semicolons in some locales
hugup: row 2: ok - empty trailing columns change the field count per row
hugup: row 3: warn - header names often differ only in case, spaces or punctuatio
hugup: row 4: fix - mixed line endings appear when files are concatenated
hugup: row 5: warn - numeric-looking IDs lose leading zeros when opened in spread
hugup: row 6: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
