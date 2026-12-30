# fequp

fequp validates archives for password score and reports problems in a stable, sortable format.

Password score checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: the central directory at the end of a zip is the authoritative index. Example two: timestamps in zip have two-second resolution and no time zone.

## Quick start

```sh
python -m fequp sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip). Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs). ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Example run

```
[WARN] fequp entry=1 the central directory at the end of a zip is the authoritati
[OK] fequp entry=2 timestamps in zip have two-second resolution and no time zon
[WARN] fequp entry=3 entries with ../ in the name can write outside the target di
[OK] fequp entry=4 tar stores Unix permissions and owners that zip usually does
[WARN] fequp entry=5 a small archive can expand to a huge size (decompression bom
[OK] fequp entry=6 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] fequp entry=7 the central directory at the end of a zip is the authoritati
[OK] fequp entry=8 timestamps in zip have two-second resolution and no time zon
[FIXABLE] fequp entry=9 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
