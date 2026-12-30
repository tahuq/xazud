# hizuj

hizuj: point it at your TOML files, get a list of dotted audit findings, nothing more.

hizuj - dotted audit for TOML files, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

The short version: dotted keys and table headers can define the same table in conflicting ways. Also, integers are 64-bit, so larger values must be strings.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m hizuj sample.toml
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N tables |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |

## What it catches

- A table cannot be defined twice, even with the same keys.
- Local date-times carry no offset and are easy to misread as UTC.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.
- Inline tables cannot span multiple lines in TOML 1.0.

## Questions

**Will it modify my TOML files?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed table by table, so size is bounded by disk, not memory.


## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Patches with a fixture are easy to merge.

## Notes on TOML files

Dotted keys and table headers can define the same table in conflicting ways. Integers are 64-bit, so larger values must be strings. A table cannot be defined twice, even with the same keys. Local date-times carry no offset and are easy to misread as UTC. Arrays of tables ([[x]]) and plain arrays look similar but behave differently. Inline tables cannot span multiple lines in TOML 1.0.

## Sample output

```
hizuj [repair] table #1: dotted keys and table headers can define the same table in c
hizuj [repair] table #2: integers are 64-bit, so larger values must be strings
hizuj [repair] table #3: a table cannot be defined twice, even with the same keys
hizuj [pass] table #4: local date-times carry no offset and are easy to misread as 
hizuj [repair] table #5: arrays of tables ([[x]]) and plain arrays look similar but b
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

hizuj only handles dotted audit for TOML files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
