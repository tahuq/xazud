# tobid

tobid is a Python utility that inspects URLs for default audit issues and returns a precise exit code.

tobid - default audit for URLs, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: percent-encoding is case-insensitive in hex digits but many tools compare bytes, while the WHATWG URL standard and RFC 3986 parse some inputs differently.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m tobid sample.url
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |

## What it catches

- Default ports (80, 443) are usually dropped in canonical form.
- Query parameter order is not significant to most servers but breaks naive caching.
- A path of /a/../b normalizes to /b, which some proxies skip.
- Internationalized domain names are compared in punycode form.

## Questions

**Will it modify my URLs?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**How big can inputs be?**
Inputs are processed URL by URL, so size is bounded by disk, not memory.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Bug reports with a tiny reproducing URL get fixed first.

## Notes on URLs

Percent-encoding is case-insensitive in hex digits but many tools compare bytes. The WHATWG URL standard and RFC 3986 parse some inputs differently. Default ports (80, 443) are usually dropped in canonical form. Query parameter order is not significant to most servers but breaks naive caching. A path of /a/../b normalizes to /b, which some proxies skip. Internationalized domain names are compared in punycode form.

## Sample output

```
tobid [repair] URL #1: percent-encoding is case-insensitive in hex digits but many 
tobid [pass] URL #2: the WHATWG URL standard and RFC 3986 parse some inputs diffe
tobid [pass] URL #3: default ports (80, 443) are usually dropped in canonical for
tobid [note] URL #4: query parameter order is not significant to most servers but
tobid [pass] URL #5: a path of /a/../b normalizes to /b, which some proxies skip
tobid [note] URL #6: internationalized domain names are compared in punycode form
tobid [pass] URL #7: percent-encoding is case-insensitive in hex digits but many 
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
