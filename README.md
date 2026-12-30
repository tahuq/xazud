# qumew

Use qumew when you want store scan on archives to fail loudly in CI instead of quietly in production.

Store scan checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m qumew sample.zip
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
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## The problem

Tar stores Unix permissions and owners that zip usually does not. That alone justifies a check. Add the fact that timestamps in zip have two-second resolution and no time zone.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- The central directory at the end of a zip is the authoritative index.
- A small archive can expand to a huge size (decompression bombs).

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[WARN] qumew entry=1 tar stores Unix permissions and owners that zip usually does
[OK] qumew entry=2 timestamps in zip have two-second resolution and no time zon
[FIXABLE] qumew entry=3 entries with ../ in the name can write outside the target di
[FIXABLE] qumew entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] qumew entry=5 the central directory at the end of a zip is the authoritati
[WARN] qumew entry=6 a small archive can expand to a huge size (decompression bom
[WARN] qumew entry=7 tar stores Unix permissions and owners that zip usually does
[OK] qumew entry=8 timestamps in zip have two-second resolution and no time zon
[WARN] qumew entry=9 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
