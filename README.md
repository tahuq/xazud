# pefum

This repository holds pefum, a dependency-free Python helper that makes tls score on HTTP exchanges predictable.

pefum: compact http utility for tls score (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, redirects drop or keep the method depending on the status code. Second, a CORS preflight is only sent for non-simple methods or headers.

## Usage

```sh
python -m pefum input.http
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
- Vary: Origin is needed when the allowed origin depends on the request.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers. A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Example report

```
pefum: request 1: fix - redirects drop or keep the method depending on the status co
pefum: request 2: warn - a CORS preflight is only sent for non-simple methods or head
pefum: request 3: fix - a 304 response carries no body, so validators matter
pefum: request 4: warn - header names are case-insensitive but some proxies still man
pefum: request 5: fix - Vary: Origin is needed when the allowed origin depends on th
pefum: request 6: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

pefum only handles tls score for HTTP exchanges. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
