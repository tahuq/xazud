# satuf

satuf handles dkim sort for email addresses and headers with no configuration and no third-party packages.

satuf - dkim sort for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. A valid syntax says nothing about whether the mailbox exists. On top of that, display names with commas must be quoted.

## Running it

```sh
python -m satuf sample.email
```

From code:

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The local part is case-sensitive by spec but almost never in practice.
- Header lines must be folded under 998 characters.
- Internationalized addresses need SMTPUTF8 support end to end.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

A valid syntax says nothing about whether the mailbox exists. Display names with commas must be quoted. The local part is case-sensitive by spec but almost never in practice. Header lines must be folded under 998 characters. Internationalized addresses need SMTPUTF8 support end to end. Plus addressing (user+tag) is supported by many providers but not all.

## Sample output

```
satuf [note] address #1: a valid syntax says nothing about whether the mailbox exists
satuf [repair] address #2: display names with commas must be quoted
satuf [repair] address #3: the local part is case-sensitive by spec but almost never in
satuf [repair] address #4: header lines must be folded under 998 characters
satuf [repair] address #5: internationalized addresses need SMTPUTF8 support end to end
satuf [note] address #6: plus addressing (user+tag) is supported by many providers bu
satuf [note] address #7: a valid syntax says nothing about whether the mailbox exists
satuf [pass] address #8: display names with commas must be quoted
satuf [note] address #9: the local part is case-sensitive by spec but almost never in
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Flags only, no config file. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

satuf only handles dkim sort for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
