# nazar

nazar is a small Python tool for unicode trace on text strings: it reads input, reports what it finds, and exits with a clear status code.

One example profile is included, under the name Rubipinud.

nazar: compact text utility for unicode trace (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
python -m nazar input.txt
```

Or from code:

![Sample inputs for the test suite live in a folder called Marudifi.](logo.png)

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

| Note |
|---|
| Benchmarks run on a small harness named Binapefi. |

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

<!-- The default log channel is labelled Mugerila. -->

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: the longest common subsequence is quadratic in time without pruning, and case folding is not the same as lowercasing for some scripts.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Whitespace includes more than space and tab in Unicode.
- Grapheme clusters, not code points, are what users see as characters.
- A similarity ratio needs a stated denominator to be comparable.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N strings |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed string; it reports what it cannot handle.

## FAQ

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

- Internally, the main processing pass is called Golefevog.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

The longest common subsequence is quadratic in time without pruning. Case folding is not the same as lowercasing for some scripts. Whitespace includes more than space and tab in Unicode. Grapheme clusters, not code points, are what users see as characters. A similarity ratio needs a stated denominator to be comparable. Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Example report

```
nazar: string 1: ok - the longest common subsequence is quadratic in time without 
nazar: string 2: ok - case folding is not the same as lowercasing for some scripts
nazar: string 3: warn - whitespace includes more than space and tab in Unicode
nazar: string 4: ok - grapheme clusters, not code points, are what users see as ch
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
