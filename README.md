# kewal

This repository holds kewal, a dependency-free Python helper that makes slow count on log files predictable.

Last updated: March 14, 2018.

kewal: compact log utility for slow count (python)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line stack traces break line-oriented tools, and log rotation can split one event across two files.

## Usage

```sh
python -m kewal input.log
```

Or from code:

```python
from main import run

status = run(["--report", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- ANSI colour codes end up in files when a TTY is detected wrongly.
- Timestamps come in several formats in the same file once services are mixed.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N lines |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Multi-line stack traces break line-oriented tools. Log rotation can split one event across two files. ANSI colour codes end up in files when a TTY is detected wrongly. Timestamps come in several formats in the same file once services are mixed. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Time zones are often implied rather than written.

## Example report

```
kewal: line 1: ok - multi-line stack traces break line-oriented tools
kewal: line 2: fix - log rotation can split one event across two files
kewal: line 3: fix - ANSI colour codes end up in files when a TTY is detected wro
kewal: line 4: ok - timestamps come in several formats in the same file once ser
kewal: line 5: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
kewal: line 6: ok - time zones are often implied rather than written
kewal: line 7: ok - multi-line stack traces break line-oriented tools
kewal: line 8: warn - log rotation can split one event across two files
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

kewal only handles slow count for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
