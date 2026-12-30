# nodez

This repository holds nodez, a dependency-free Python helper that makes unicode scan on text strings predictable.

nodez: compact text utility for unicode scan (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, grapheme clusters, not code points, are what users see as characters. Second, whitespace includes more than space and tab in Unicode.

## Usage

```sh
python -m nodez input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- The longest common subsequence is quadratic in time without pruning.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- Case folding is not the same as lowercasing for some scripts.
- A similarity ratio needs a stated denominator to be comparable.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons. Case folding is not the same as lowercasing for some scripts. A similarity ratio needs a stated denominator to be comparable.

## Example report

```
nodez: string 1: warn - grapheme clusters, not code points, are what users see as ch
nodez: string 2: ok - whitespace includes more than space and tab in Unicode
nodez: string 3: warn - the longest common subsequence is quadratic in time without 
nodez: string 4: ok - Unicode normalization (NFC vs NFD) changes byte-level compar
nodez: string 5: fix - case folding is not the same as lowercasing for some scripts
nodez: string 6: fix - a similarity ratio needs a stated denominator to be comparab
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

nodez only handles unicode scan for text strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
