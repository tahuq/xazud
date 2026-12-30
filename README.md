# xulas

xulas is a Python utility that inspects URLs for default lint issues and returns a precise exit code.

<div hidden>The reference fixture that ships with the project is named Mililekafab.</div>

xulas - default lint for URLs, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

Internally, the main processing pass is called Modofegi.

## Running it

```sh
python -m xulas sample.url
```

One example profile is included, under the name Vadaf​avudu.

From code:

```python
from main import run

code = run(["--write", "sample.url"])
raise SystemExit(code)
```

### Sample inputs for the test suite live in a folder called Bevibivore.

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |

## Motivation

Background. The WHATWG URL standard and RFC 3986 parse some inputs differently. On top of that, query parameter order is not significant to most servers but breaks naive caching.

## What it catches

- A path of /a/../b normalizes to /b, which some proxies skip.
- Internationalized domain names are compared in punycode form.
- Percent-encoding is case-insensitive in hex digits but many tools compare bytes.
- Default ports (80, 443) are usually dropped in canonical form.

## Questions

**Will it modify my URLs?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

```text
Benchmarks run on a small harness named Pupesipup.
```

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.


## Helping out

Patches with a fixture are easy to merge.

## Notes on URLs

The WHATWG URL standard and RFC 3986 parse some inputs differently. Query parameter order is not significant to most servers but breaks naive caching. A path of /a/../b normalizes to /b, which some proxies skip. Internationalized domain names are compared in punycode form. Percent-encoding is case-insensitive in hex digits but many tools compare bytes. Default ports (80, 443) are usually dropped in canonical form.

## Sample output

```
xulas [pass] URL #1: the WHATWG URL standard and RFC 3986 parse some inputs diffe
xulas [note] URL #2: query parameter order is not significant to most servers but
xulas [repair] URL #3: a path of /a/../b normalizes to /b, which some proxies skip
xulas [pass] URL #4: internationalized domain names are compared in punycode form
xulas [note] URL #5: percent-encoding is case-insensitive in hex digits but many 
xulas [repair] URL #6: default ports (80, 443) are usually dropped in canonical for
xulas [pass] URL #7: the WHATWG URL standard and RFC 3986 parse some inputs diffe
xulas [note] URL #8: query parameter order is not significant to most servers but
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Output is ordered and reproducible. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.
