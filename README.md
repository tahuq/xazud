# vaguh

I wrote vaguh after the third time dotted count in TOML files broke a release; it is one Python file.

vaguh - dotted count for TOML files, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: a table cannot be defined twice, even with the same keys, while dotted keys and table headers can define the same table in conflicting ways.

## Running it

```sh
python -m vaguh sample.toml
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Integers are 64-bit, so larger values must be strings.
- Local date-times carry no offset and are easy to misread as UTC.
- Inline tables cannot span multiple lines in TOML 1.0.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N tables |
| `-` | read from stdin |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on TOML files

A table cannot be defined twice, even with the same keys. Dotted keys and table headers can define the same table in conflicting ways. Integers are 64-bit, so larger values must be strings. Local date-times carry no offset and are easy to misread as UTC. Inline tables cannot span multiple lines in TOML 1.0. Arrays of tables ([[x]]) and plain arrays look similar but behave differently.

## Sample output

```
vaguh [pass] table #1: a table cannot be defined twice, even with the same keys
vaguh [note] table #2: dotted keys and table headers can define the same table in c
vaguh [pass] table #3: integers are 64-bit, so larger values must be strings
vaguh [note] table #4: local date-times carry no offset and are easy to misread as 
vaguh [pass] table #5: inline tables cannot span multiple lines in TOML 1.0
vaguh [pass] table #6: arrays of tables ([[x]]) and plain arrays look similar but b
vaguh [note] table #7: a table cannot be defined twice, even with the same keys
vaguh [pass] table #8: dotted keys and table headers can define the same table in c
vaguh [repair] table #9: integers are 64-bit, so larger values must be strings
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

vaguh only handles dotted count for TOML files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
