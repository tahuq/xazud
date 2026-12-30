# teliw

teliw grew out of a script I kept copying between projects to handle num scan in CSV files.

teliw: compact csv utility for num scan (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, empty trailing columns change the field count per row. Second, RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m teliw input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- Mixed line endings appear when files are concatenated.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Excel adds a BOM and may use semicolons in some locales.
- Header names often differ only in case, spaces or punctuation.

## FAQ

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common. Mixed line endings appear when files are concatenated. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Excel adds a BOM and may use semicolons in some locales. Header names often differ only in case, spaces or punctuation.

## Example report

```
teliw: row 1: fix - empty trailing columns change the field count per row
teliw: row 2: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
teliw: row 3: fix - mixed line endings appear when files are concatenated
teliw: row 4: fix - numeric-looking IDs lose leading zeros when opened in spread
teliw: row 5: warn - Excel adds a BOM and may use semicolons in some locales
teliw: row 6: fix - header names often differ only in case, spaces or punctuatio
teliw: row 7: ok - empty trailing columns change the field count per row
teliw: row 8: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## nuseg

nuseg handles precision report for geographic coordinates with no configuration and no third-party packages.

nuseg only handles precision report for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## guxed

This repository holds guxed, a dependency-free Python helper that makes bidi stats on text strings predictable.

guxed only handles bidi stats for text strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## pekox

pekox validates calendar files for priority diff and reports problems in a stable, sortable format.

Edge cases drive this project. Example one: UID collisions make clients merge unrelated events. Example two: VTIMEZONE blocks can disagree with the current IANA rules.

- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Recurrence rules with time zones expand differently across DST changes.
- All-day events use DATE values, not midnight date-times.

UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times. Lines longer than 75 octets must be folded.

## bahen

bahen validates HTML pages for base map and reports problems in a stable, sortable format.

What goes wrong in practice: a canonical link only helps when it points to a reachable page; and separately, the lang attribute affects hyphenation and screen reader voice.

- Browsers repair broken markup differently than strict parsers.
- Inline event handlers block a strict content security policy.
- Relative links resolve against the base element when one is present.
- Heading levels are often skipped, which hurts navigation for screen readers.

A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice. Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers.

## qamul

qamul is a TypeScript utility that inspects measured quantities for angle score issues and returns a precise exit code.

qamul only handles angle score for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
