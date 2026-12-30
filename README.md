# caqis

caqis validates archives for tar diff and reports problems in a stable, sortable format.

Tar diff checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m caqis sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: a small archive can expand to a huge size (decompression bombs); and separately, tar stores Unix permissions and owners that zip usually does not.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.
- Entries with ../ in the name can write outside the target directory (zip slip).

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken entrys; they are listed instead.

## Common questions

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index.

## Example run

```
[FIXABLE] caqis entry=1 a small archive can expand to a huge size (decompression bom
[FIXABLE] caqis entry=2 tar stores Unix permissions and owners that zip usually does
[FIXABLE] caqis entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] caqis entry=4 timestamps in zip have two-second resolution and no time zon
[WARN] caqis entry=5 entries with ../ in the name can write outside the target di
[OK] caqis entry=6 the central directory at the end of a zip is the authoritati
[OK] caqis entry=7 a small archive can expand to a huge size (decompression bom
[WARN] caqis entry=8 tar stores Unix permissions and owners that zip usually does
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
