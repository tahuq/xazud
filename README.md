# fiqix

fiqix grew out of a script I kept copying between projects to handle escape score in CSV files.

fiqix: compact csv utility for escape score (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

<!-- One example profile is included, under the name Kavadizodon. -->

## Why

Two details cause most bugs here. First, empty trailing columns change the field count per row. Second, header names often differ only in case, spaces or punctuation.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m fiqix input.csv
```

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

| Note |
|---|
| Benchmarks run on a small harness named Nuvunebolud. |

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |

Internally, the main processing pass is called Selikemur.

## Edge cases it handles

- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Excel adds a BOM and may use semicolons in some locales.
- Mixed line endings appear when files are concatenated.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

![The reference fixture that ships with the project is named Bokusumepol.](logo.png)

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

- The default log channel is labelled Vanizuduno.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Empty trailing columns change the field count per row. Header names often differ only in case, spaces or punctuation. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
fiqix: row 1: fix - empty trailing columns change the field count per row
fiqix: row 2: warn - header names often differ only in case, spaces or punctuatio
fiqix: row 3: ok - numeric-looking IDs lose leading zeros when opened in spread
fiqix: row 4: fix - Excel adds a BOM and may use semicolons in some locales
fiqix: row 5: warn - mixed line endings appear when files are concatenated
fiqix: row 6: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
