# qeduv

This repository holds qeduv, a dependency-free Python helper that makes lcs diff on text strings predictable.

qeduv: compact text utility for lcs diff (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m qeduv input.txt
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
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

Two details cause most bugs here. First, whitespace includes more than space and tab in Unicode. Second, case folding is not the same as lowercasing for some scripts.

## Edge cases it handles

- Grapheme clusters, not code points, are what users see as characters.
- The longest common subsequence is quadratic in time without pruning.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Whitespace includes more than space and tab in Unicode. Case folding is not the same as lowercasing for some scripts. Grapheme clusters, not code points, are what users see as characters. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons. A similarity ratio needs a stated denominator to be comparable.

## Example report

```
qeduv: string 1: warn - whitespace includes more than space and tab in Unicode
qeduv: string 2: warn - case folding is not the same as lowercasing for some scripts
qeduv: string 3: warn - grapheme clusters, not code points, are what users see as ch
qeduv: string 4: warn - the longest common subsequence is quadratic in time without 
qeduv: string 5: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
qeduv: string 6: fix - a similarity ratio needs a stated denominator to be comparab
qeduv: string 7: ok - whitespace includes more than space and tab in Unicode
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
