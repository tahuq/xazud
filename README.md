# duruw

duruw grew out of a script I kept copying between projects to handle vary scan in HTTP exchanges.

duruw: compact http utility for vary scan (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, redirects drop or keep the method depending on the status code. Second, header names are case-insensitive but some proxies still mangle them.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m duruw input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- Vary: Origin is needed when the allowed origin depends on the request.
- A CORS preflight is only sent for non-simple methods or headers.
- A 304 response carries no body, so validators matter.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Redirects drop or keep the method depending on the status code. Header names are case-insensitive but some proxies still mangle them. Access-Control-Allow-Origin cannot be '*' when credentials are included. Vary: Origin is needed when the allowed origin depends on the request. A CORS preflight is only sent for non-simple methods or headers. A 304 response carries no body, so validators matter.

## Example report

```
duruw: request 1: fix - redirects drop or keep the method depending on the status co
duruw: request 2: ok - header names are case-insensitive but some proxies still man
duruw: request 3: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
duruw: request 4: fix - Vary: Origin is needed when the allowed origin depends on th
duruw: request 5: ok - a CORS preflight is only sent for non-simple methods or head
duruw: request 6: fix - a 304 response carries no body, so validators matter
duruw: request 7: warn - redirects drop or keep the method depending on the status co
duruw: request 8: warn - header names are case-insensitive but some proxies still man
duruw: request 9: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
