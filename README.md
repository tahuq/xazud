# wujic

This repository holds wujic, a dependency-free Python helper that makes cookie trace on HTTP exchanges predictable.

wujic: compact http utility for cookie trace (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, Access-Control-Allow-Origin cannot be '*' when credentials are included. Second, redirects drop or keep the method depending on the status code.

## Usage

```sh
python -m wujic input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A 304 response carries no body, so validators matter.
- Header names are case-insensitive but some proxies still mangle them.
- A CORS preflight is only sent for non-simple methods or headers.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N requests |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed request; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Access-Control-Allow-Origin cannot be '*' when credentials are included. Redirects drop or keep the method depending on the status code. A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. A CORS preflight is only sent for non-simple methods or headers. Vary: Origin is needed when the allowed origin depends on the request.

## Example report

```
wujic: request 1: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
wujic: request 2: warn - redirects drop or keep the method depending on the status co
wujic: request 3: warn - a 304 response carries no body, so validators matter
wujic: request 4: fix - header names are case-insensitive but some proxies still man
wujic: request 5: ok - a CORS preflight is only sent for non-simple methods or head
wujic: request 6: warn - Vary: Origin is needed when the allowed origin depends on th
wujic: request 7: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
wujic: request 8: warn - redirects drop or keep the method depending on the status co
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
