# nonus

nonus handles encode score for URLs with no configuration and no third-party packages.

nonus - encode score for URLs, in Python

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

- Background.
- Query parameter order is not significant to most servers but breaks naive caching.
- On top of that, percent-encoding is case-insensitive in hex digits but many tools compare bytes.

## Running it

```sh
python -m nonus sample.url
```

- From code:

```python
from main import run

code = run(["--format ndjson", "sample.url"])
raise SystemExit(code)
```

- Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Internationalized domain names are compared in punycode form.
- A path of /a/../b normalizes to /b, which some proxies skip.
- Default ports (80, 443) are usually dropped in canonical form.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

- Single file, standard library only.
- Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N URLs |

## Known gaps

- Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

- Patches with a fixture are easy to merge.

## Notes on URLs

- Query parameter order is not significant to most servers but breaks naive caching.
- Percent-encoding is case-insensitive in hex digits but many tools compare bytes.
- Internationalized domain names are compared in punycode form.
- A path of /a/../b normalizes to /b, which some proxies skip.
- Default ports (80, 443) are usually dropped in canonical form.
- The WHATWG URL standard and RFC 3986 parse some inputs differently.

## Sample output

```
nonus [repair] URL #1: query parameter order is not significant to most servers but
nonus [note] URL #2: percent-encoding is case-insensitive in hex digits but many 
nonus [repair] URL #3: internationalized domain names are compared in punycode form
nonus [pass] URL #4: a path of /a/../b normalizes to /b, which some proxies skip
```

## Tests

- Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly.
- A fixed bug gets a new fixture.

## Choices made

- Strict by default, with flags to loosen.
- Flags only, no config file.
- Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

- nonus only handles encode score for URLs.
- Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

- The project is young but used daily.
- Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

- Open an issue with the smallest URL that shows the problem, the exact command you ran and the output you expected.
- Reports with a failing input are fixed first.
