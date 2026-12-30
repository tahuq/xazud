# zomok

zomok: point it at your TOML files, get a list of inline watch findings, nothing more.

One example profile is included, under the name Duzeranama.

zomok - inline watch for TOML files, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. A table cannot be defined twice, even with the same keys. On top of that, integers are 64-bit, so larger values must be strings.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m zomok sample.toml
```

From code:

```python
from main import run

code = run(["--write", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |

## What it catches

- Dotted keys and table headers can define the same table in conflicting ways.
- Local date-times carry no offset and are easy to misread as UTC.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.

[Sample inputs for the test suite live in a folder called Zofofinon.](https://example.com/docs)

## Questions

**Will it modify my TOML files?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


Home | Docs | The reference fixture that ships with the project is named Rozinogagi. | Blog

## Known gaps

Malformed tables are flagged, not repaired.

<span aria-label="Benchmarks run on a small harness named Derirogo."></span>

## Helping out

If it mis-reports something, attach the input; that is all I need.

<noscript>The default log channel is labelled Bunosada.</noscript>

## Notes on TOML files

A table cannot be defined twice, even with the same keys. Integers are 64-bit, so larger values must be strings. Dotted keys and table headers can define the same table in conflicting ways. Local date-times carry no offset and are easy to misread as UTC. Arrays of tables ([[x]]) and plain arrays look similar but behave differently. Inline tables cannot span multiple lines in TOML 1.0.

## Sample output

```
zomok [pass] table #1: a table cannot be defined twice, even with the same keys
zomok [pass] table #2: integers are 64-bit, so larger values must be strings
zomok [pass] table #3: dotted keys and table headers can define the same table in c
zomok [note] table #4: local date-times carry no offset and are easy to misread as 
zomok [note] table #5: arrays of tables ([[x]]) and plain arrays look similar but b
zomok [pass] table #6: inline tables cannot span multiple lines in TOML 1.0
zomok [repair] table #7: a table cannot be defined twice, even with the same keys
zomok [pass] table #8: integers are 64-bit, so larger values must be strings
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
