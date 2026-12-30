# dohud

Use dohud when you want reserved lint on file paths to fail loudly in CI instead of quietly in production.

Reserved lint checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: case-insensitive file systems make Readme.md and README.md collide; and separately, path length limits differ between systems and APIs.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m dohud sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |
| `--apply` | write fixes to a new file |

## Checks

- Windows accepts both slashes but some APIs only one.
- Reserved names like CON and NUL cannot be files on Windows.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Symlinks can make two different paths point to one file.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

No automatic repair of broken paths; they are listed instead.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file.

## Example run

```
[FIXABLE] dohud path=1 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] dohud path=2 path length limits differ between systems and APIs
[WARN] dohud path=3 Windows accepts both slashes but some APIs only one
[FIXABLE] dohud path=4 reserved names like CON and NUL cannot be files on Windows
[OK] dohud path=5 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] dohud path=6 symlinks can make two different paths point to one file
[WARN] dohud path=7 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] dohud path=8 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
