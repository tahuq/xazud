# kofik

kofik grew out of a script I kept copying between projects to handle gzip fix in HTTP exchanges.

kofik: compact http utility for gzip fix (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Vary: Origin is needed when the allowed origin depends on the request, and Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Usage

```sh
python -m kofik input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Redirects drop or keep the method depending on the status code.
- Header names are case-insensitive but some proxies still mangle them.
- A CORS preflight is only sent for non-simple methods or headers.
- A 304 response carries no body, so validators matter.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included. Redirects drop or keep the method depending on the status code. Header names are case-insensitive but some proxies still mangle them. A CORS preflight is only sent for non-simple methods or headers. A 304 response carries no body, so validators matter.

## Example report

```
kofik: request 1: warn - Vary: Origin is needed when the allowed origin depends on th
kofik: request 2: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
kofik: request 3: fix - redirects drop or keep the method depending on the status co
kofik: request 4: warn - header names are case-insensitive but some proxies still man
kofik: request 5: warn - a CORS preflight is only sent for non-simple methods or head
kofik: request 6: warn - a 304 response carries no body, so validators matter
kofik: request 7: ok - Vary: Origin is needed when the allowed origin depends on th
kofik: request 8: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
kofik: request 9: warn - redirects drop or keep the method depending on the status co
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
