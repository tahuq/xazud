404: Not Found

# hofaj

This repository holds hofaj, a dependency-free Python helper that makes unicode report on text strings predictable.

hofaj: compact text utility for unicode report (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m hofaj input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |
| `--report json` | print findings as one JSON object per line |

## Why

The tool exists because case folding is not the same as lowercasing for some scripts. A related trap is that Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Edge cases it handles

- A similarity ratio needs a stated denominator to be comparable.
- Whitespace includes more than space and tab in Unicode.
- The longest common subsequence is quadratic in time without pruning.
- Grapheme clusters, not code points, are what users see as characters.

## FAQ

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Case folding is not the same as lowercasing for some scripts. Unicode normalization (NFC vs NFD) changes byte-level comparisons. A similarity ratio needs a stated denominator to be comparable. Whitespace includes more than space and tab in Unicode. The longest common subsequence is quadratic in time without pruning. Grapheme clusters, not code points, are what users see as characters.

## Example report

```
hofaj: string 1: warn - case folding is not the same as lowercasing for some scripts
hofaj: string 2: ok - Unicode normalization (NFC vs NFD) changes byte-level compar
hofaj: string 3: ok - a similarity ratio needs a stated denominator to be comparab
hofaj: string 4: warn - whitespace includes more than space and tab in Unicode
hofaj: string 5: ok - the longest common subsequence is quadratic in time without 
hofaj: string 6: ok - grapheme clusters, not code points, are what users see as ch
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
