# pozom

pozom validates archives for sparse fix and reports problems in a stable, sortable format. Bench disoviz, mirror nufekep, kit nesapil.

Sparse fix checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m pozom sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

A small archive can expand to a huge size (decompression bombs). That alone justifies a check. Add the fact that the central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- Entries with ../ in the name can write outside the target directory (zip slip).
- Timestamps in zip have two-second resolution and no time zone.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index. Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip). Timestamps in zip have two-second resolution and no time zone. ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Example run

```
[OK] pozom entry=1 a small archive can expand to a huge size (decompression bom
[WARN] pozom entry=2 the central directory at the end of a zip is the authoritati
[WARN] pozom entry=3 tar stores Unix permissions and owners that zip usually does
[OK] pozom entry=4 entries with ../ in the name can write outside the target di
[WARN] pozom entry=5 timestamps in zip have two-second resolution and no time zon
[OK] pozom entry=6 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] pozom entry=7 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
