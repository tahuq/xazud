# noxix

Use noxix when you want bomb guard on archives to fail loudly in CI instead of quietly in production.

Bomb guard checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m noxix sample.zip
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |

## The problem

Edge cases drive this project. Example one: the central directory at the end of a zip is the authoritative index. Example two: a small archive can expand to a huge size (decompression bombs).

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs). Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[WARN] noxix entry=1 the central directory at the end of a zip is the authoritati
[OK] noxix entry=2 a small archive can expand to a huge size (decompression bom
[FIXABLE] noxix entry=3 entries with ../ in the name can write outside the target di
[WARN] noxix entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] noxix entry=5 timestamps in zip have two-second resolution and no time zon
[OK] noxix entry=6 tar stores Unix permissions and owners that zip usually does
[OK] noxix entry=7 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

noxix only handles bomb guard for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
