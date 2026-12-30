# nulap

nulap exists because dotdot guard on file paths kept going wrong in our scripts.

Dotdot guard checks for file paths (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: reserved names like CON and NUL cannot be files on Windows. Example two: symlinks can make two different paths point to one file.

## Quick start

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Windows accepts both slashes but some APIs only one.
- Case-insensitive file systems make Readme.md and README.md collide.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Path length limits differ between systems and APIs.

## Setup

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken paths; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Unicode file names may be stored in NFC or NFD depending on the OS. Path length limits differ between systems and APIs.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nulap only handles dotdot guard for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest path that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
