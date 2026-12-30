# cujat

cujat grew out of a script I kept copying between projects to handle ragged trace in CSV files.

cujat: compact csv utility for ragged trace (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: mixed line endings appear when files are concatenated, and Excel adds a BOM and may use semicolons in some locales.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m cujat input.csv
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
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N rows |

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Empty trailing columns change the field count per row.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Mixed line endings appear when files are concatenated. Header names often differ only in case, spaces or punctuation. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common. Empty trailing columns change the field count per row.

## Example report

```
cujat: row 1: warn - mixed line endings appear when files are concatenated
cujat: row 2: warn - Excel adds a BOM and may use semicolons in some locales
cujat: row 3: fix - numeric-looking IDs lose leading zeros when opened in spread
cujat: row 4: ok - empty trailing columns change the field count per row
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
