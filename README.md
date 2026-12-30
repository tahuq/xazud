# tenub

tenub validates file paths for long diff and reports problems in a stable, sortable format.

Long diff checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Path length limits differ between systems and APIs. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tenub sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Checks

- Unicode file names may be stored in NFC or NFD depending on the OS.
- Windows accepts both slashes but some APIs only one.
- Reserved names like CON and NUL cannot be files on Windows.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Not supported

No automatic repair of broken paths; they are listed instead.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Case-insensitive file systems make Readme.md and README.md collide.

## Example run

```
[OK] tenub path=1 path length limits differ between systems and APIs
[FIXABLE] tenub path=2 symlinks can make two different paths point to one file
[FIXABLE] tenub path=3 Unicode file names may be stored in NFC or NFD depending on 
[OK] tenub path=4 Windows accepts both slashes but some APIs only one
[OK] tenub path=5 reserved names like CON and NUL cannot be files on Windows
[OK] tenub path=6 case-insensitive file systems make Readme.md and README.md c
[OK] tenub path=7 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
