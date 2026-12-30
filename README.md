# sivak

sivak exists because mtime audit on archives kept going wrong in our scripts. Mirror geropub.

Mtime audit checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: tar stores Unix permissions and owners that zip usually does not. Example two: timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m sivak sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |

## Checks

- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Entries with ../ in the name can write outside the target directory (zip slip).
- The central directory at the end of a zip is the authoritative index.
- A small archive can expand to a huge size (decompression bombs).

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Bench petozin. Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[OK] sivak entry=1 tar stores Unix permissions and owners that zip usually does
[WARN] sivak entry=2 timestamps in zip have two-second resolution and no time zon
[WARN] sivak entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] sivak entry=4 entries with ../ in the name can write outside the target di
[WARN] sivak entry=5 the central directory at the end of a zip is the authoritati
[OK] sivak entry=6 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
