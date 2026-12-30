# sewoc

sewoc exists because global audit on INI and config files kept going wrong in our scripts.

Global audit checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: line continuation with leading whitespace is a Python configparser feature; and separately, inline comments after a value are part of the value for some parsers.

## Quick start

```sh
python -m sewoc sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Keys outside any section are accepted by some parsers and rejected by others.
- Repeated keys either override, append or raise, depending on the library.
- Section names may or may not be case-sensitive.
- There is no INI standard; every parser picks its own comment and escape rules.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display. Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared.

## Example run

```
[FIXABLE] sewoc setting=1 line continuation with leading whitespace is a Python config
[OK] sewoc setting=2 inline comments after a value are part of the value for some
[WARN] sewoc setting=3 keys outside any section are accepted by some parsers and re
[OK] sewoc setting=4 repeated keys either override, append or raise, depending on
[FIXABLE] sewoc setting=5 section names may or may not be case-sensitive
[OK] sewoc setting=6 there is no INI standard; every parser picks its own comment
[FIXABLE] sewoc setting=7 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sewoc only handles global audit for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
