# wusud

I wrote wusud after the third time return diff in email addresses and headers broke a release; it is one Python file.

wusud - return diff for email addresses and headers, in Python

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

| Point 1 |
|--------|
| Single file, standard library only. |
| Works on Python 3.10 or newer. |

## Running it

```sh
python -m wusud sample.email
```

| Point 2 |
|--------|
| From code: |

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

| Point 3 |
|--------|
| Exit codes: 0 clean, 1 findings, 2 unreadable input. |

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N addresss |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |

## Motivation

| Point 4 |
|--------|
| Background. |
| Plus addressing (user+tag) is supported by many providers but not all. |
| On top of that, the local part is case-sensitive by spec but almost never in practice. |

## What it catches

- Internationalized addresses need SMTPUTF8 support end to end.
- Display names with commas must be quoted.
- A valid syntax says nothing about whether the mailbox exists.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my email addresses and headers?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed address by address, so size is bounded by disk, not memory.

## Helping out

| Point 5 |
|--------|
| If it mis-reports something, attach the input; that is all I need. |

## Notes on email addresses and headers

| Point 6 |
|--------|
| Plus addressing (user+tag) is supported by many providers but not all. |
| The local part is case-sensitive by spec but almost never in practice. |
| Internationalized addresses need SMTPUTF8 support end to end. |
| Display names with commas must be quoted. |
| A valid syntax says nothing about whether the mailbox exists. |
| Header lines must be folded under 998 characters. |

## Sample output

```
wusud [pass] address #1: plus addressing (user+tag) is supported by many providers bu
wusud [pass] address #2: the local part is case-sensitive by spec but almost never in
wusud [note] address #3: internationalized addresses need SMTPUTF8 support end to end
wusud [pass] address #4: display names with commas must be quoted
wusud [pass] address #5: a valid syntax says nothing about whether the mailbox exists
wusud [repair] address #6: header lines must be folded under 998 characters
wusud [note] address #7: plus addressing (user+tag) is supported by many providers bu
wusud [note] address #8: the local part is case-sensitive by spec but almost never in
```

## Tests

| Point 7 |
|--------|
| Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. |
| A fixed bug gets a new fixture. |

## Choices made

| Point 8 |
|--------|
| Flags only, no config file. |
| Strict by default, with flags to loosen. |
| Output is ordered and reproducible. |

## History

- v0.1.0: initial tagged release.
