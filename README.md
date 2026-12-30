# dagid

dagid exists because lens summary on image metadata kept going wrong in our scripts.

Lens summary checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m dagid sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

EXIF orientation means stored pixels may be rotated relative to display. That alone justifies a check. Add the fact that GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- XMP and IPTC can hold conflicting values for the same field.
- EXIF date-times have no time zone unless the offset tags are present.
- Resizing tools often drop metadata silently.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Does it touch the original image metadata?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. XMP and IPTC can hold conflicting values for the same field. EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared.

## Example run

```
[OK] dagid tag=1 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] dagid tag=2 GPS coordinates in EXIF are rationals in degrees, minutes an
[WARN] dagid tag=3 XMP and IPTC can hold conflicting values for the same field
[WARN] dagid tag=4 EXIF date-times have no time zone unless the offset tags are
[FIXABLE] dagid tag=5 resizing tools often drop metadata silently
[WARN] dagid tag=6 metadata can leak location and device details when images ar
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dagid only handles lens summary for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
