# dunih bench foruduz

Use dunih when you want unc map on file paths to fail loudly in CI instead of quietly in production. Mirror vilovob.

Unc map checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: Windows accepts both slashes but some APIs only one; and separately, reserved names like CON and NUL cannot be files on Windows.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m dunih sample.path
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Symlinks can make two different paths point to one file.
- Case-insensitive file systems make Readme.md and README.md collide.
- Path length limits differ between systems and APIs.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Common questions

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[OK] dunih path=1 Windows accepts both slashes but some APIs only one
[OK] dunih path=2 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] dunih path=3 symlinks can make two different paths point to one file
[OK] dunih path=4 case-insensitive file systems make Readme.md and README.md c
[OK] dunih path=5 path length limits differ between systems and APIs
[FIXABLE] dunih path=6 Unicode file names may be stored in NFC or NFD depending on 
[OK] dunih path=7 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
