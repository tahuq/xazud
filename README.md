# diquv

diquv validates file paths for hidden score and reports problems in a stable, sortable format.

Hidden score checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m diquv sample.path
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## The problem

Case-insensitive file systems make Readme.md and README.md collide. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads paths incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[OK] diquv path=1 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] diquv path=2 symlinks can make two different paths point to one file
[OK] diquv path=3 reserved names like CON and NUL cannot be files on Windows
[WARN] diquv path=4 Windows accepts both slashes but some APIs only one
[FIXABLE] diquv path=5 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

diquv only handles hidden score for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
