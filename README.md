# mecub

Use mecub when you want slip lint on archives to fail loudly in CI instead of quietly in production.

Slip lint checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: a small archive can expand to a huge size (decompression bombs). Example two: ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m mecub sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N entrys |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- The central directory at the end of a zip is the authoritative index.
- Timestamps in zip have two-second resolution and no time zone.
- Entries with ../ in the name can write outside the target directory (zip slip).

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.


## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

A small archive can expand to a huge size (decompression bombs). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not. The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[FIXABLE] mecub entry=1 a small archive can expand to a huge size (decompression bom
[OK] mecub entry=2 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] mecub entry=3 tar stores Unix permissions and owners that zip usually does
[FIXABLE] mecub entry=4 the central directory at the end of a zip is the authoritati
[FIXABLE] mecub entry=5 timestamps in zip have two-second resolution and no time zon
[OK] mecub entry=6 entries with ../ in the name can write outside the target di
[FIXABLE] mecub entry=7 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
