# cemid

Use cemid when you want lens lint on image metadata to fail loudly in CI instead of quietly in production.

Lens lint checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: metadata can leak location and device details when images are shared. Example two: EXIF orientation means stored pixels may be rotated relative to display.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m cemid sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.
- XMP and IPTC can hold conflicting values for the same field.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Metadata can leak location and device details when images are shared. EXIF orientation means stored pixels may be rotated relative to display. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[OK] cemid tag=1 metadata can leak location and device details when images ar
[OK] cemid tag=2 EXIF orientation means stored pixels may be rotated relative
[WARN] cemid tag=3 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] cemid tag=4 resizing tools often drop metadata silently
[WARN] cemid tag=5 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] cemid tag=6 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] cemid tag=7 metadata can leak location and device details when images ar
[OK] cemid tag=8 EXIF orientation means stored pixels may be rotated relative
[WARN] cemid tag=9 EXIF date-times have no time zone unless the offset tags are
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
