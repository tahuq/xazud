# daqed

daqed is a Python utility that inspects TOML files for inline scan issues and returns a precise exit code.  

daqed - inline scan for TOML files, in Python


## Links

* [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

The short version: a table cannot be defined twice, even with the same keys. Also, dotted keys and table headers can define the same table in conflicting ways.  

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.  

## Running it

```sh
python -m daqed sample.toml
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
| `--limit N` | inspect at most N tables |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

## What it catches

* Arrays of tables ([[x]]) and plain arrays look similar but behave differently.
* Inline tables cannot span multiple lines in TOML 1.0.  
* Integers are 64-bit, so larger values must be strings.
* Local date-times carry no offset and are easy to misread as UTC.

## Questions

**Will it modify my TOML files?**  
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**  
Findings are ordered by position, then by rule name.


## Known gaps

Malformed tables are flagged, not repaired.  

## Helping out

Patches with a fixture are easy to merge.  

## Notes on TOML files

A table cannot be defined twice, even with the same keys. Dotted keys and table headers can define the same table in conflicting ways. Arrays of tables ([[x]]) and plain arrays look similar but behave differently. Inline tables cannot span multiple lines in TOML 1.0. Integers are 64-bit, so larger values must be strings. Local date-times carry no offset and are easy to misread as UTC.

## Sample output

```
daqed [repair] table #1: a table cannot be defined twice, even with the same keys
daqed [pass] table #2: dotted keys and table headers can define the same table in c
daqed [note] table #3: arrays of tables ([[x]]) and plain arrays look similar but b
daqed [pass] table #4: inline tables cannot span multiple lines in TOML 1.0
daqed [repair] table #5: integers are 64-bit, so larger values must be strings
daqed [pass] table #6: local date-times carry no offset and are easy to misread as 
daqed [note] table #7: a table cannot be defined twice, even with the same keys
daqed [note] table #8: dotted keys and table headers can define the same table in c
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.  

## History

* v0.1.0: initial tagged release.
