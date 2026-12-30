# kukid

kukid grew out of a script I kept copying between projects to handle zero stats in text strings.

kukid: compact text utility for zero stats (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because case folding is not the same as lowercasing for some scripts. A related trap is that grapheme clusters, not code points, are what users see as characters.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m kukid input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- Whitespace includes more than space and tab in Unicode.
- The longest common subsequence is quadratic in time without pruning.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## FAQ

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Case folding is not the same as lowercasing for some scripts. Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons. A similarity ratio needs a stated denominator to be comparable.

## Example report

```
kukid: string 1: warn - case folding is not the same as lowercasing for some scripts
kukid: string 2: ok - grapheme clusters, not code points, are what users see as ch
kukid: string 3: warn - whitespace includes more than space and tab in Unicode
kukid: string 4: warn - the longest common subsequence is quadratic in time without 
kukid: string 5: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
kukid: string 6: fix - a similarity ratio needs a stated denominator to be comparab
kukid: string 7: fix - case folding is not the same as lowercasing for some scripts
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
