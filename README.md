# gowub

gowub is a small project.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

gowub validates file paths for nfd guard and reports problems in a stable, sortable format.

Nfd guard checks for file paths (python, single file, no dependencies)

## Quick start

```sh
python -m gowub sample.path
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: Windows accepts both slashes but some APIs only one; and separately, symlinks can make two different paths point to one file.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Windows accepts both slashes but some APIs only one. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs.

## Example run

```
[OK] gowub path=1 Windows accepts both slashes but some APIs only one
[FIXABLE] gowub path=2 symlinks can make two different paths point to one file
[OK] gowub path=3 reserved names like CON and NUL cannot be files on Windows
[OK] gowub path=4 Unicode file names may be stored in NFC or NFD depending on 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gowub only handles nfd guard for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest path that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
