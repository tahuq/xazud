# curet

curet exists because altitude stats on image metadata kept going wrong in our scripts. Bench dirufaf, mirror fidifir.

Altitude stats checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: EXIF orientation means stored pixels may be rotated relative to display; and separately, resizing tools often drop metadata silently.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m curet sample.exif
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
| `--first N` | check only the first N tags |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- Metadata can leak location and device details when images are shared.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF date-times have no time zone unless the offset tags are present.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads tags incrementally, so memory use stays low.


## Not supported

No automatic repair of broken tags; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF date-times have no time zone unless the offset tags are present.

## Example run

```
[FIXABLE] curet tag=1 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] curet tag=2 resizing tools often drop metadata silently
[FIXABLE] curet tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] curet tag=4 metadata can leak location and device details when images ar
[FIXABLE] curet tag=5 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] curet tag=6 EXIF date-times have no time zone unless the offset tags are
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
