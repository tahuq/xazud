# mazol

mazol is a small Python tool for mime stats on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

mazol: compact http utility for mime stats (python)

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

```sh
python -m mazol input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

Most projects meet this problem only at the edges, which is why it is easy to get wrong: a CORS preflight is only sent for non-simple methods or headers, and Access-Control-Allow-Origin cannot be '*' when credentials are included.

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

- A 304 response carries no body, so validators matter.
- Header names are case-insensitive but some proxies still mangle them.
- Vary: Origin is needed when the allowed origin depends on the request.

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |

Locale-specific formats are detected but not converted.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

A CORS preflight is only sent for non-simple methods or headers. Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. Redirects drop or keep the method depending on the status code.

```
mazol: request 1: fix - a CORS preflight is only sent for non-simple methods or head
mazol: request 2: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
mazol: request 3: warn - a 304 response carries no body, so validators matter
mazol: request 4: warn - header names are case-insensitive but some proxies still man
mazol: request 5: ok - Vary: Origin is needed when the allowed origin depends on th
mazol: request 6: ok - redirects drop or keep the method depending on the status co
mazol: request 7: fix - a CORS preflight is only sent for non-simple methods or head
```

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. There is no configuration file, only flags.

- 0.1.0: first release.
