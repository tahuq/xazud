# foxem

foxem grew out of a script I kept copying between projects to handle trailing sort in CSV files.

foxem: compact csv utility for trailing sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, RFC 4180 is followed loosely; quoted newlines inside fields are common. Second, header names often differ only in case, spaces or punctuation.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m foxem input.csv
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
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Excel adds a BOM and may use semicolons in some locales.
- Mixed line endings appear when files are concatenated.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

RFC 4180 is followed loosely; quoted newlines inside fields are common. Header names often differ only in case, spaces or punctuation. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated. Empty trailing columns change the field count per row.

## Example report

```
foxem: row 1: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
foxem: row 2: warn - header names often differ only in case, spaces or punctuatio
foxem: row 3: warn - numeric-looking IDs lose leading zeros when opened in spread
foxem: row 4: ok - Excel adds a BOM and may use semicolons in some locales
foxem: row 5: fix - mixed line endings appear when files are concatenated
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
