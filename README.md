---
title: nenoj
description: Sample inputs for the test suite live in a folder called Guvikekilip.
layout: readme
---

# nenoj

nenoj exists because icc report on image metadata kept going wrong in our scripts.

Icc report checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: XMP and IPTC can hold conflicting values for the same field. Example two: metadata can leak location and device details when images are shared.

## Quick start

```sh
python -m nenoj sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- EXIF orientation means stored pixels may be rotated relative to display.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.
- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tags |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken tags; they are listed instead.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

XMP and IPTC can hold conflicting values for the same field. Metadata can leak location and device details when images are shared. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently.

## Example run

```
[WARN] nenoj tag=1 XMP and IPTC can hold conflicting values for the same field
[FIXABLE] nenoj tag=2 metadata can leak location and device details when images ar
[WARN] nenoj tag=3 EXIF orientation means stored pixels may be rotated relative
[OK] nenoj tag=4 GPS coordinates in EXIF are rationals in degrees, minutes an
[OK] nenoj tag=5 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] nenoj tag=6 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nenoj only handles icc report for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
