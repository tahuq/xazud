# xucuq

xucuq exists because flash audit on image metadata kept going wrong in our scripts.

Flash audit checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m xucuq sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Example two: metadata can leak location and device details when images are shared.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Resizing tools often drop metadata silently.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF date-times have no time zone unless the offset tags are present.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tags |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken tags; they are listed instead.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[WARN] xucuq tag=1 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] xucuq tag=2 metadata can leak location and device details when images ar
[WARN] xucuq tag=3 resizing tools often drop metadata silently
[OK] xucuq tag=4 XMP and IPTC can hold conflicting values for the same field
[OK] xucuq tag=5 EXIF date-times have no time zone unless the offset tags are
[OK] xucuq tag=6 EXIF orientation means stored pixels may be rotated relative
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xucuq only handles flash audit for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
