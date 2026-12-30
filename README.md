# tukib

tukib exists because rel fix on file paths kept going wrong in our scripts.

Rel fix checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: path length limits differ between systems and APIs; and separately, case-insensitive file systems make Readme.md and README.md collide.

## Quick start

```sh
python -m tukib sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Unicode file names may be stored in NFC or NFD depending on the OS.
- Symlinks can make two different paths point to one file.
- Windows accepts both slashes but some APIs only one.
- Reserved names like CON and NUL cannot be files on Windows.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Path length limits differ between systems and APIs. Case-insensitive file systems make Readme.md and README.md collide. Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows.

## Example run

```
[FIXABLE] tukib path=1 path length limits differ between systems and APIs
[FIXABLE] tukib path=2 case-insensitive file systems make Readme.md and README.md c
[OK] tukib path=3 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] tukib path=4 symlinks can make two different paths point to one file
[OK] tukib path=5 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tukib only handles rel fix for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest path that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
