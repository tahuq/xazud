# naweh

naweh validates file paths for nfd diff and reports problems in a stable, sortable format.

Nfd diff checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: symlinks can make two different paths point to one file. Example two: path length limits differ between systems and APIs.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m naweh sample.path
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
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |

## Checks

- Unicode file names may be stored in NFC or NFD depending on the OS.
- Reserved names like CON and NUL cannot be files on Windows.
- Windows accepts both slashes but some APIs only one.

## Common questions

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Symlinks can make two different paths point to one file. Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide.

## Example run

```
[WARN] naweh path=1 symlinks can make two different paths point to one file
[WARN] naweh path=2 path length limits differ between systems and APIs
[FIXABLE] naweh path=3 Unicode file names may be stored in NFC or NFD depending on 
[WARN] naweh path=4 reserved names like CON and NUL cannot be files on Windows
[OK] naweh path=5 Windows accepts both slashes but some APIs only one
[OK] naweh path=6 case-insensitive file systems make Readme.md and README.md c
[WARN] naweh path=7 symlinks can make two different paths point to one file
[WARN] naweh path=8 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
