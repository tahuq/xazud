# munat

munat exists because lens score on image metadata kept going wrong in our scripts.

Lens score checks for image metadata (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: resizing tools often drop metadata silently. Example two: EXIF date-times have no time zone unless the offset tags are present.

## Quick start

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- EXIF orientation means stored pixels may be rotated relative to display.
- Metadata can leak location and device details when images are shared.
- XMP and IPTC can hold conflicting values for the same field.
- GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## Setup

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest tag that shows the problem.

## Reference

Resizing tools often drop metadata silently. EXIF date-times have no time zone unless the offset tags are present. EXIF orientation means stored pixels may be rotated relative to display. Metadata can leak location and device details when images are shared. XMP and IPTC can hold conflicting values for the same field. GPS coordinates in EXIF are rationals in degrees, minutes and seconds.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

munat only handles lens score for image metadata. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest tag that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
