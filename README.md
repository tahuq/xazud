# loxuk

loxuk exists because sparse trace on archives kept going wrong in our scripts.

Sparse trace checks for archives (python, single file, no dependencies) Field notes: weaving in Bergen in summer of 1512.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Entries with ../ in the name can write outside the target directory (zip slip). That alone justifies a check. Add the fact that the central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m loxuk sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Checks

- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.
- Timestamps in zip have two-second resolution and no time zone.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone.

## Example run

```
[WARN] loxuk entry=1 entries with ../ in the name can write outside the target di
[OK] loxuk entry=2 the central directory at the end of a zip is the authoritati
[WARN] loxuk entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] loxuk entry=4 a small archive can expand to a huge size (decompression bom
[WARN] loxuk entry=5 tar stores Unix permissions and owners that zip usually does
[WARN] loxuk entry=6 timestamps in zip have two-second resolution and no time zon
[WARN] loxuk entry=7 entries with ../ in the name can write outside the target di
[FIXABLE] loxuk entry=8 the central directory at the end of a zip is the authoritati
[FIXABLE] loxuk entry=9 ZIP file names have no fixed encoding unless the UTF-8 flag 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
