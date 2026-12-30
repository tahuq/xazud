---
title: nomec
description: Sample inputs for the test suite live in a folder called Vupinipifor.
layout: readme
---

# nomec

nomec grew out of a script I kept copying between projects to handle cookie diff in HTTP exchanges.

nomec: compact http utility for cookie diff (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because redirects drop or keep the method depending on the status code. A related trap is that a 304 response carries no body, so validators matter.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m nomec input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N requests |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Vary: Origin is needed when the allowed origin depends on the request.
- Header names are case-insensitive but some proxies still mangle them.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## FAQ

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Redirects drop or keep the method depending on the status code. A 304 response carries no body, so validators matter. Vary: Origin is needed when the allowed origin depends on the request. Header names are case-insensitive but some proxies still mangle them. Access-Control-Allow-Origin cannot be '*' when credentials are included. A CORS preflight is only sent for non-simple methods or headers.

## Example report

```
nomec: request 1: warn - redirects drop or keep the method depending on the status co
nomec: request 2: ok - a 304 response carries no body, so validators matter
nomec: request 3: fix - Vary: Origin is needed when the allowed origin depends on th
nomec: request 4: warn - header names are case-insensitive but some proxies still man
nomec: request 5: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
nomec: request 6: fix - a CORS preflight is only sent for non-simple methods or head
nomec: request 7: ok - redirects drop or keep the method depending on the status co
nomec: request 8: ok - a 304 response carries no body, so validators matter
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
