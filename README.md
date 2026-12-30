# jigib

jigib: point it at your email addresses and headers, get a list of display count findings, nothing more.

jigib - display count for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

The short version: display names with commas must be quoted. Also, plus addressing (user+tag) is supported by many providers but not all.

## Running it

```sh
python -m jigib sample.email
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Header lines must be folded under 998 characters.
- The local part is case-sensitive by spec but almost never in practice.
- Internationalized addresses need SMTPUTF8 support end to end.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--limit N` | inspect at most N addresss |

## Known gaps

Malformed addresss are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on email addresses and headers

Display names with commas must be quoted. Plus addressing (user+tag) is supported by many providers but not all. Header lines must be folded under 998 characters. The local part is case-sensitive by spec but almost never in practice. Internationalized addresses need SMTPUTF8 support end to end. A valid syntax says nothing about whether the mailbox exists.

## Sample output

```
jigib [repair] address #1: display names with commas must be quoted
jigib [note] address #2: plus addressing (user+tag) is supported by many providers bu
jigib [pass] address #3: header lines must be folded under 998 characters
jigib [pass] address #4: the local part is case-sensitive by spec but almost never in
jigib [note] address #5: internationalized addresses need SMTPUTF8 support end to end
jigib [pass] address #6: a valid syntax says nothing about whether the mailbox exists
jigib [repair] address #7: display names with commas must be quoted
jigib [repair] address #8: plus addressing (user+tag) is supported by many providers bu
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Ambiguity is reported, never guessed. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

jigib only handles display count for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
