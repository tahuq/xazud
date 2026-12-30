# cesig

cesig validates file paths for slash summary and reports problems in a stable, sortable format. Bench zudamum, mirror zudamum zudamum.

Slash summary checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: symlinks can make two different paths point to one file; and separately, case-insensitive file systems make Readme.md and README.md collide.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m cesig sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- Windows accepts both slashes but some APIs only one.
- Reserved names like CON and NUL cannot be files on Windows.
- Path length limits differ between systems and APIs.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Symlinks can make two different paths point to one file. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[WARN] cesig path=1 symlinks can make two different paths point to one file
[FIXABLE] cesig path=2 case-insensitive file systems make Readme.md and README.md c
[OK] cesig path=3 Windows accepts both slashes but some APIs only one
[FIXABLE] cesig path=4 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] cesig path=5 path length limits differ between systems and APIs
[FIXABLE] cesig path=6 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] cesig path=7 symlinks can make two different paths point to one file
[WARN] cesig path=8 case-insensitive file systems make Readme.md and README.md c
[WARN] cesig path=9 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
