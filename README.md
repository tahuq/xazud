# dilut

dilut validates image metadata for iptc watch and reports problems in a stable, sortable format.

Iptc watch checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: XMP and IPTC can hold conflicting values for the same field. Example two: metadata can leak location and device details when images are shared.

## Quick start

```sh
python -m dilut sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF date-times have no time zone unless the offset tags are present.
- EXIF orientation means stored pixels may be rotated relative to display.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display. Resizing tools often drop metadata silently.

## Example run

```
[WARN] dilut tag=1 XMP and IPTC can hold conflicting values for the same field
[WARN] dilut tag=2 metadata can leak location and device details when images ar
[WARN] dilut tag=3 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] dilut tag=4 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] dilut tag=5 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] dilut tag=6 resizing tools often drop metadata silently
[OK] dilut tag=7 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] dilut tag=8 metadata can leak location and device details when images ar
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dilut only handles iptc watch for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
