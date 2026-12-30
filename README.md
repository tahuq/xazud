# muxuh

muxuh validates image metadata for orientation scan and reports problems in a stable, sortable format.

Orientation scan checks for image metadata (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m muxuh sample.exif
```

From code:

```python
from main import run

code = run(["--apply", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

EXIF date-times have no time zone unless the offset tags are present. That alone justifies a check. Add the fact that resizing tools often drop metadata silently.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Metadata can leak location and device details when images are shared.
- XMP and IPTC can hold conflicting values for the same field.
- EXIF orientation means stored pixels may be rotated relative to display.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N tags |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken tags; they are listed instead.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads tags incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

EXIF date-times have no time zone unless the offset tags are present. Resizing tools often drop metadata silently. Metadata can leak location and device details when images are shared. XMP and IPTC can hold conflicting values for the same field. EXIF orientation means stored pixels may be rotated relative to display. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Example run

```
[WARN] muxuh tag=1 EXIF date-times have no time zone unless the offset tags are
[WARN] muxuh tag=2 resizing tools often drop metadata silently
[FIXABLE] muxuh tag=3 metadata can leak location and device details when images ar
[OK] muxuh tag=4 XMP and IPTC can hold conflicting values for the same field
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

muxuh only handles orientation scan for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
