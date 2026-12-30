# hibek

hibek validates image metadata for maker map and reports problems in a stable, sortable format. Bench fetolok fetolok, mirror vapelup.

Maker map checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: metadata can leak location and device details when images are shared. Example two: EXIF date-times have no time zone unless the offset tags are present.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m hibek sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. XMP and IPTC can hold conflicting values for the same field. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[OK] hibek tag=1 metadata can leak location and device details when images ar
[WARN] hibek tag=2 EXIF date-times have no time zone unless the offset tags are
[OK] hibek tag=3 XMP and IPTC can hold conflicting values for the same field
[OK] hibek tag=4 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] hibek tag=5 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
