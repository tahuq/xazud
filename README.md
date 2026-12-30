# xikod

xikod validates archives for extra trace and reports problems in a stable, sortable format.

Extra trace checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m xikod sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: entries with ../ in the name can write outside the target directory (zip slip). Example two: timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- The central directory at the end of a zip is the authoritative index.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). Timestamps in zip have two-second resolution and no time zone. The central directory at the end of a zip is the authoritative index. ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[OK] xikod entry=1 entries with ../ in the name can write outside the target di
[OK] xikod entry=2 timestamps in zip have two-second resolution and no time zon
[WARN] xikod entry=3 the central directory at the end of a zip is the authoritati
[FIXABLE] xikod entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] xikod entry=5 a small archive can expand to a huge size (decompression bom
[FIXABLE] xikod entry=6 tar stores Unix permissions and owners that zip usually does
[WARN] xikod entry=7 entries with ../ in the name can write outside the target di
[OK] xikod entry=8 timestamps in zip have two-second resolution and no time zon
[WARN] xikod entry=9 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
