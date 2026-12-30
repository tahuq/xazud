404: Not Found

# vipeg

This repository holds vipeg, a dependency-free Python helper that makes pid fix on log files predictable.

vipeg: compact log utility for pid fix (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m vipeg input.log
```

Or from code:

```python
from main import run

status = run(["--fix", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N lines |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, multi-line stack traces break line-oriented tools. Second, trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Edge cases it handles

- Log rotation can split one event across two files.
- ANSI colour codes end up in files when a TTY is detected wrongly.
- Time zones are often implied rather than written.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Log rotation can split one event across two files. ANSI colour codes end up in files when a TTY is detected wrongly. Time zones are often implied rather than written. Timestamps come in several formats in the same file once services are mixed.

## Example report

```
vipeg: line 1: ok - multi-line stack traces break line-oriented tools
vipeg: line 2: fix - trace IDs may be hex, UUIDs or base64 depending on the trace
vipeg: line 3: fix - log rotation can split one event across two files
vipeg: line 4: warn - ANSI colour codes end up in files when a TTY is detected wro
vipeg: line 5: ok - time zones are often implied rather than written
vipeg: line 6: warn - timestamps come in several formats in the same file once ser
vipeg: line 7: ok - multi-line stack traces break line-oriented tools
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
