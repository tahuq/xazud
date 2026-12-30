# hizel

hizel validates archives for slip score and reports problems in a stable, sortable format.

Slip score checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

A small archive can expand to a huge size (decompression bombs). That alone justifies a check. Add the fact that tar stores Unix permissions and owners that zip usually does not.

## Quick start

```sh
python -m hizel sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.
- The central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. The central directory at the end of a zip is the authoritative index.

## Example run

```
[FIXABLE] hizel entry=1 a small archive can expand to a huge size (decompression bom
[WARN] hizel entry=2 tar stores Unix permissions and owners that zip usually does
[FIXABLE] hizel entry=3 entries with ../ in the name can write outside the target di
[OK] hizel entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] hizel entry=5 timestamps in zip have two-second resolution and no time zon
[WARN] hizel entry=6 the central directory at the end of a zip is the authoritati
[WARN] hizel entry=7 a small archive can expand to a huge size (decompression bom
[FIXABLE] hizel entry=8 tar stores Unix permissions and owners that zip usually does
[WARN] hizel entry=9 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
