# mutug

mutug validates archives for central guard and reports problems in a stable, sortable format.

Central guard checks for archives (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

| Point 1 |
|--------|
| What goes wrong in practice: a small archive can expand to a huge size (decompression bombs); and separately, entries with ../ in the name can write outside the target directory (zip slip). |

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

| Point 2 |
|--------|
| Zero dependencies; requires Python 3.10 or newer. |

## Quick start

```sh
python -m mutug sample.zip
```

| Point 3 |
|--------|
| From code: |

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

| Point 4 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N entrys |

## Checks

- The central directory at the end of a zip is the authoritative index.
- Tar stores Unix permissions and owners that zip usually does not.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

## Not supported

| Point 5 |
|--------|
| Pathological inputs may be slow; correctness wins. |

## Reporting issues

| Point 6 |
|--------|
| Pull requests should add a test that fails before the fix. |

## Reference

| Point 7 |
|--------|
| A small archive can expand to a huge size (decompression bombs). |
| Entries with ../ in the name can write outside the target directory (zip slip). |
| The central directory at the end of a zip is the authoritative index. |
| Tar stores Unix permissions and owners that zip usually does not. |
| ZIP file names have no fixed encoding unless the UTF-8 flag is set. |
| Timestamps in zip have two-second resolution and no time zone. |

## Example run

```
[WARN] mutug entry=1 a small archive can expand to a huge size (decompression bom
[FIXABLE] mutug entry=2 entries with ../ in the name can write outside the target di
[OK] mutug entry=3 the central directory at the end of a zip is the authoritati
[FIXABLE] mutug entry=4 tar stores Unix permissions and owners that zip usually does
[WARN] mutug entry=5 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] mutug entry=6 timestamps in zip have two-second resolution and no time zon
[FIXABLE] mutug entry=7 a small archive can expand to a huge size (decompression bom
[FIXABLE] mutug entry=8 entries with ../ in the name can write outside the target di
[FIXABLE] mutug entry=9 the central directory at the end of a zip is the authoritati
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Stable ordering of results. |
| Results on stdout, errors on stderr. |
| Unclear input is flagged rather than interpreted. |

## Releases

- 0.1.0 published as a GitHub release.
