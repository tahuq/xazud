# vabes

vabes exists because dir map on archives kept going wrong in our scripts. Bench rotodar.

Dir map checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m vabes sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

The central directory at the end of a zip is the authoritative index. That alone justifies a check. Add the fact that timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- A small archive can expand to a huge size (decompression bombs).
- Entries with ../ in the name can write outside the target directory (zip slip).

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not. ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[WARN] vabes entry=1 the central directory at the end of a zip is the authoritati
[FIXABLE] vabes entry=2 timestamps in zip have two-second resolution and no time zon
[OK] vabes entry=3 tar stores Unix permissions and owners that zip usually does
[FIXABLE] vabes entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] vabes entry=5 a small archive can expand to a huge size (decompression bom
[FIXABLE] vabes entry=6 entries with ../ in the name can write outside the target di
[OK] vabes entry=7 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
