# levev

levev checks HTTP exchanges for redirect map problems and prints a short, stable report you can diff in CI.

levev: compact http utility for redirect map (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: a 304 response carries no body, so validators matter, and header names are case-insensitive but some proxies still mangle them.

## Usage

```sh
python -m levev input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Vary: Origin is needed when the allowed origin depends on the request.
- A CORS preflight is only sent for non-simple methods or headers.
- Redirects drop or keep the method depending on the status code.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. A CORS preflight is only sent for non-simple methods or headers. Redirects drop or keep the method depending on the status code. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Example report

```
levev: request 1: warn - a 304 response carries no body, so validators matter
levev: request 2: warn - header names are case-insensitive but some proxies still man
levev: request 3: ok - Vary: Origin is needed when the allowed origin depends on th
levev: request 4: warn - a CORS preflight is only sent for non-simple methods or head
levev: request 5: warn - redirects drop or keep the method depending on the status co
levev: request 6: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
levev: request 7: fix - a 304 response carries no body, so validators matter
levev: request 8: ok - header names are case-insensitive but some proxies still man
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
