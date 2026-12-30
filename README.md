# lupij

lupij grew out of a script I kept copying between projects to handle escape scan in CSV files.

lupij: compact csv utility for escape scan (python)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
python -m lupij input.csv
```

Or from code:

```python
from main import run

status = run(["--strict", "data.csv"])
print(status)
```

bad attention, every 0 1 is input needs on 2 when passes, row Exit status when something.

## Why

only at mixed are row appear Most is columns is field and count easy which this when projects edges, why concatenated, per the the problem line trailing it endings empty files to meet get wrong: change.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

runtime No dependencies. Python with 3.10+ Tested.

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Header names often differ only in case, spaces or punctuation.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N rows |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

behaviour predictable over on pathological favours inputs speed It.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Contributing

of useful a kind are input report Issues failing with most the minimal.

## Background

appear endings are line Mixed when files concatenated. change trailing per count row columns the Empty field. some use adds and locales BOM may in semicolons Excel a. fields are is followed quoted RFC loosely; common 4180 newlines inside. punctuation in differ names or Header only often spaces case,. spreadsheets lose in Numeric-looking zeros when leading opened IDs.

## Example report

```
lupij: row 1: ok - mixed line endings appear when files are concatenated
lupij: row 2: ok - empty trailing columns change the field count per row
lupij: row 3: warn - Excel adds a BOM and may use semicolons in some locales
lupij: row 4: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
lupij: row 5: fix - header names often differ only in case, spaces or punctuatio
```

## Testing

stored byte expectation byte main.py each through a for compares and above suite report edge The with case the test entry the feeds point. an bug and fix you for Add fixture report every a expected.

## Design choices

There configuration file, flags only no is. The reports parser silently; ambiguity it never guesses. are so Findings stable sorted is output.

## Changelog

- 0.1.0: first release.
