# zuvib

Use zuvib when you want gps trace on image metadata to fail loudly in CI instead of quietly in production.

Gps trace checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: XMP and IPTC can hold conflicting values for the same field. Example two: resizing tools often drop metadata silently.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m zuvib sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tags |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- Metadata can leak location and device details when images are shared.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF orientation means stored pixels may be rotated relative to display.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

XMP and IPTC can hold conflicting values for the same field. Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[FIXABLE] zuvib tag=1 XMP and IPTC can hold conflicting values for the same field
[WARN] zuvib tag=2 resizing tools often drop metadata silently
[OK] zuvib tag=3 EXIF date-times have no time zone unless the offset tags are
[WARN] zuvib tag=4 metadata can leak location and device details when images ar
[OK] zuvib tag=5 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zuvib only handles gps trace for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
