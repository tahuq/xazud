Access denied

# paxuc

paxuc validates image metadata for exposure summary and reports problems in a stable, sortable format.

Exposure summary checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: resizing tools often drop metadata silently. Example two: XMP and IPTC can hold conflicting values for the same field.

## Quick start

```sh
python -m paxuc sample.exif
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
- Metadata can leak location and device details when images are shared.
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
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Resizing tools often drop metadata silently. XMP and IPTC can hold conflicting values for the same field. GPS coordinates in EXIF are rationals in degrees, minutes and seconds. Metadata can leak location and device details when images are shared. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display.

## Example run

```
[FIXABLE] paxuc tag=1 resizing tools often drop metadata silently
[WARN] paxuc tag=2 XMP and IPTC can hold conflicting values for the same field
[OK] paxuc tag=3 GPS coordinates in EXIF are rationals in degrees, minutes an
[FIXABLE] paxuc tag=4 metadata can leak location and device details when images ar
[OK] paxuc tag=5 EXIF date-times have no time zone unless the offset tags are
[WARN] paxuc tag=6 EXIF orientation means stored pixels may be rotated relative
[FIXABLE] paxuc tag=7 resizing tools often drop metadata silently
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

paxuc only handles exposure summary for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
