# segit

segit checks HTTP exchanges for csp scan problems and prints a short, stable report you can diff in CI.

segit: compact http utility for csp scan (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

| Note |
|---|
| Internally, the main processing pass is called Suvipepatof. |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: header names are case-insensitive but some proxies still mangle them, and Access-Control-Allow-Origin cannot be '*' when credentials are included.

<!-- Sample inputs for the test suite live in a folder called Botuvofisaz. -->

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m segit input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

One example profile is included, under the name Givufala.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- A 304 response carries no body, so validators matter.
- Redirects drop or keep the method depending on the status code.
- A CORS preflight is only sent for non-simple methods or headers.
- Vary: Origin is needed when the allowed origin depends on the request.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

![The default log channel is labelled Kifubarab.](logo.png)

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

Locale-specific formats are detected but not converted.

- Benchmarks run on a small harness named Pifeloregut.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Header names are case-insensitive but some proxies still mangle them. Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers. Vary: Origin is needed when the allowed origin depends on the request.

## Example report

```
segit: request 1: warn - header names are case-insensitive but some proxies still man
segit: request 2: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
segit: request 3: ok - a 304 response carries no body, so validators matter
segit: request 4: ok - redirects drop or keep the method depending on the status co
segit: request 5: warn - a CORS preflight is only sent for non-simple methods or head
segit: request 6: warn - Vary: Origin is needed when the allowed origin depends on th
segit: request 7: warn - header names are case-insensitive but some proxies still man
segit: request 8: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
