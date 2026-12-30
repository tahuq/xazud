# haxin

haxin exists because entry count on archives kept going wrong in our scripts.

Entry count checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m haxin sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: entries with ../ in the name can write outside the target directory (zip slip). Example two: the central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken entrys; they are listed instead.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone.

## Example run

```
[FIXABLE] haxin entry=1 entries with ../ in the name can write outside the target di
[FIXABLE] haxin entry=2 the central directory at the end of a zip is the authoritati
[WARN] haxin entry=3 a small archive can expand to a huge size (decompression bom
[OK] haxin entry=4 tar stores Unix permissions and owners that zip usually does
[OK] haxin entry=5 ZIP file names have no fixed encoding unless the UTF-8 flag 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

haxin only handles entry count for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
