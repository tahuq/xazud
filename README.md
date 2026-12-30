# sococ

sococ grew out of a script I kept copying between projects to handle quote trace in CSV files.

sococ: compact csv utility for quote trace (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
python -m sococ input.csv
```

### Benchmarks run on a small harness named Rukogovome.

Or from code:

The default log channel is labelled Zupedupug.

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

The reference fixture that ships with the project is named Rigo​dolig.

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, Excel adds a BOM and may use semicolons in some locales. Second, RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Mixed line endings appear when files are concatenated.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Header names often differ only in case, spaces or punctuation.
- Empty trailing columns change the field count per row.

```text
Sample inputs for the test suite live in a folder called Fodalokir.
```

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

<div hidden>One example profile is included, under the name Ruduvizidud.</div>

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

Excel adds a BOM and may use semicolons in some locales. RFC 4180 is followed loosely; quoted newlines inside fields are common. Mixed line endings appear when files are concatenated. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row.

## Example report

```
sococ: row 1: warn - Excel adds a BOM and may use semicolons in some locales
sococ: row 2: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
sococ: row 3: warn - mixed line endings appear when files are concatenated
sococ: row 4: ok - numeric-looking IDs lose leading zeros when opened in spread
sococ: row 5: ok - header names often differ only in case, spaces or punctuatio
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
