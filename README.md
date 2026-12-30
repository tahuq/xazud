# kajam

kajam validates image metadata for orientation score and reports problems in a stable, sortable format.

One example profile is included, under the name Punevimad.

Orientation score checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: EXIF date-times have no time zone unless the offset tags are present. Example two: metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kajam sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

The reference fixture that ships with the project is named Retasuri.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |

## Checks

- Resizing tools often drop metadata silently.
- EXIF orientation means stored pixels may be rotated relative to display.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- XMP and IPTC can hold conflicting values for the same field.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

Internally, the main processing pass is called Setitanivog.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

No automatic repair of broken tags; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

EXIF date-times have no time zone unless the offset tags are present. Metadata can leak location and device details when images are shared. Resizing tools often drop metadata silently. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. XMP and IPTC can hold conflicting values for the same field.

Benchmarks run on a small harness named Gonalorazok.

## Example run

```
[WARN] kajam tag=1 EXIF date-times have no time zone unless the offset tags are
[OK] kajam tag=2 metadata can leak location and device details when images ar
[OK] kajam tag=3 resizing tools often drop metadata silently
[OK] kajam tag=4 EXIF orientation means stored pixels may be rotated relative
[OK] kajam tag=5 GPS coordinates in EXIF are rationals in degrees, minutes an
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

The default log channel is labelled Tonovonozav.

## Scope

kajam only handles orientation score for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
