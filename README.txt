# rucol

rucol exists because slash watch on file paths kept going wrong in our scripts.

Slash watch checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m rucol sample.path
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
| `--first N` | check only the first N paths |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## The problem

Reserved names like CON and NUL cannot be files on Windows. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Checks

- Unicode file names may be stored in NFC or NFD depending on the OS.
- Path length limits differ between systems and APIs.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Path length limits differ between systems and APIs. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one.

## Example run

```
[WARN] rucol path=1 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] rucol path=2 symlinks can make two different paths point to one file
[FIXABLE] rucol path=3 Unicode file names may be stored in NFC or NFD depending on 
[WARN] rucol path=4 path length limits differ between systems and APIs
[WARN] rucol path=5 case-insensitive file systems make Readme.md and README.md c
[OK] rucol path=6 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rucol only handles slash watch for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
