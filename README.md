# mutav

mutav grew out of a script I kept copying between projects to handle ngram sort in text strings.

mutav: compact text utility for ngram sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: a similarity ratio needs a stated denominator to be comparable, and whitespace includes more than space and tab in Unicode.

## Usage

```sh
python -m mutav input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- Case folding is not the same as lowercasing for some scripts.
- Grapheme clusters, not code points, are what users see as characters.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N strings |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |

## Limitations

It does not try to repair every malformed string; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

A similarity ratio needs a stated denominator to be comparable. Whitespace includes more than space and tab in Unicode. Unicode normalization (NFC vs NFD) changes byte-level comparisons. Case folding is not the same as lowercasing for some scripts. Grapheme clusters, not code points, are what users see as characters. The longest common subsequence is quadratic in time without pruning.

## Example report

```
mutav: string 1: ok - a similarity ratio needs a stated denominator to be comparab
mutav: string 2: warn - whitespace includes more than space and tab in Unicode
mutav: string 3: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
mutav: string 4: warn - case folding is not the same as lowercasing for some scripts
mutav: string 5: ok - grapheme clusters, not code points, are what users see as ch
mutav: string 6: warn - the longest common subsequence is quadratic in time without 
mutav: string 7: warn - a similarity ratio needs a stated denominator to be comparab
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
