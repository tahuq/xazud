# rabaj

rabaj validates file paths for unc score and reports problems in a stable, sortable format. Bench semagas, mirror kizasek, kit vapovag.

Unc score checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m rabaj sample.path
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
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |

## The problem

What goes wrong in practice: Unicode file names may be stored in NFC or NFD depending on the OS; and separately, reserved names like CON and NUL cannot be files on Windows.

## Checks

- Symlinks can make two different paths point to one file.
- Case-insensitive file systems make Readme.md and README.md collide.
- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Unicode file names may be stored in NFC or NFD depending on the OS. Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs.

## Example run

```
[WARN] rabaj path=1 Unicode file names may be stored in NFC or NFD depending on 
[WARN] rabaj path=2 reserved names like CON and NUL cannot be files on Windows
[OK] rabaj path=3 symlinks can make two different paths point to one file
[OK] rabaj path=4 case-insensitive file systems make Readme.md and README.md c
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rabaj only handles unc score for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
