# vesoq

vesoq grew out of a script I kept copying between projects to handle slug trace in text strings.

vesoq: compact text utility for slug trace (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because the longest common subsequence is quadratic in time without pruning. A related trap is that a similarity ratio needs a stated denominator to be comparable.

## Usage

```sh
python -m vesoq input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Grapheme clusters, not code points, are what users see as characters.
- Whitespace includes more than space and tab in Unicode.
- Case folding is not the same as lowercasing for some scripts.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Log rotation can split one event across two files. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Multi-line stack traces break line-oriented tools. Time zones are often implied rather than written. Timestamps come in several formats in the same file once services are mixed.

## Example report

```
vesoq: string 1: warn - the longest common subsequence is quadratic in time without 
vesoq: string 2: fix - a similarity ratio needs a stated denominator to be comparab
vesoq: string 3: ok - grapheme clusters, not code points, are what users see as ch
vesoq: string 4: fix - whitespace includes more than space and tab in Unicode
vesoq: string 5: fix - case folding is not the same as lowercasing for some scripts
vesoq: string 6: ok - Unicode normalization (NFC vs NFD) changes byte-level compar
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

vesoq only handles slug trace for text strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
