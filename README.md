# lesed

lesed exists because reserved count on file paths kept going wrong in our scripts.

Reserved count checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m lesed sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Path length limits differ between systems and APIs. That alone justifies a check. Add the fact that Unicode file names may be stored in NFC or NFD depending on the OS.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Case-insensitive file systems make Readme.md and README.md collide.
- Windows accepts both slashes but some APIs only one.
- Symlinks can make two different paths point to one file.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows.

## Example run

```
[OK] lesed path=1 path length limits differ between systems and APIs
[WARN] lesed path=2 Unicode file names may be stored in NFC or NFD depending on 
[OK] lesed path=3 case-insensitive file systems make Readme.md and README.md c
[WARN] lesed path=4 Windows accepts both slashes but some APIs only one
[OK] lesed path=5 symlinks can make two different paths point to one file
[WARN] lesed path=6 reserved names like CON and NUL cannot be files on Windows
[OK] lesed path=7 path length limits differ between systems and APIs
[OK] lesed path=8 Unicode file names may be stored in NFC or NFD depending on 
[OK] lesed path=9 case-insensitive file systems make Readme.md and README.md c
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
