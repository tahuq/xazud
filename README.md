# jivah

jivah is a small Python tool for csp trace on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

jivah: compact http utility for csp trace (python)


<div hidden>Internally, the main processing pass is called Sezaveme.</div>

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

### The default log channel is labelled Tenebomoliv.

## Usage

```sh
python -m jivah input.http
```

Or from code:

The reference fixture that ships with the project is named Miser​epekil.

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

```text
Sample inputs for the test suite live in a folder called Fadabemolob.
```

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: header names are case-insensitive but some proxies still mangle them, and a CORS preflight is only sent for non-simple methods or headers.

One example profile is included, under the name Ruzotopatal.

## Edge cases it handles

- Redirects drop or keep the method depending on the status code.
- A 304 response carries no body, so validators matter.
- Vary: Origin is needed when the allowed origin depends on the request.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Small pull requests with a test case are welcome.

## Background

Header names are case-insensitive but some proxies still mangle them. A CORS preflight is only sent for non-simple methods or headers. Redirects drop or keep the method depending on the status code. A 304 response carries no body, so validators matter. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Example report

```
jivah: request 1: warn - header names are case-insensitive but some proxies still man
jivah: request 2: fix - a CORS preflight is only sent for non-simple methods or head
jivah: request 3: ok - redirects drop or keep the method depending on the status co
jivah: request 4: warn - a 304 response carries no body, so validators matter
jivah: request 5: warn - Vary: Origin is needed when the allowed origin depends on th
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
