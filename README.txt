# hagod

hagod checks HTTP exchanges for cookie sort problems and prints a short, stable report you can diff in CI.

hagod: compact http utility for cookie sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Vary: Origin is needed when the allowed origin depends on the request, and a CORS preflight is only sent for non-simple methods or headers.

## Usage

```sh
python -m hagod input.http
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
- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- Redirects drop or keep the method depending on the status code.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N requests |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Vary: Origin is needed when the allowed origin depends on the request. A CORS preflight is only sent for non-simple methods or headers. A 304 response carries no body, so validators matter. Access-Control-Allow-Origin cannot be '*' when credentials are included. Redirects drop or keep the method depending on the status code. Header names are case-insensitive but some proxies still mangle them.

## Example report

```
hagod: request 1: warn - Vary: Origin is needed when the allowed origin depends on th
hagod: request 2: warn - a CORS preflight is only sent for non-simple methods or head
hagod: request 3: warn - a 304 response carries no body, so validators matter
hagod: request 4: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
hagod: request 5: ok - redirects drop or keep the method depending on the status co
hagod: request 6: warn - header names are case-insensitive but some proxies still man
hagod: request 7: ok - Vary: Origin is needed when the allowed origin depends on th
hagod: request 8: ok - a CORS preflight is only sent for non-simple methods or head
hagod: request 9: warn - a 304 response carries no body, so validators matter
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
