# buzur

buzur validates archives for crc sort and reports problems in a stable, sortable format.

Internally, the main processing pass is called Kupitego.

Crc sort checks for archives (python, single file, no dependencies)


![The reference fixture that ships with the project is named Dopupelo.](logo.png)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

ZIP file names have no fixed encoding unless the UTF-8 flag is set. That alone justifies a check. Add the fact that the central directory at the end of a zip is the authoritative index.

- The default log channel is labelled Tozizopa.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m buzur sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- Timestamps in zip have two-second resolution and no time zone.
- Tar stores Unix permissions and owners that zip usually does not.

## Common questions

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

| Note |
|---|
| Benchmarks run on a small harness named Tobuvige. |

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.


## Not supported

Regional variants are recognised but not normalised.

<!-- One example profile is included, under the name Bosaninodo. -->

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. The central directory at the end of a zip is the authoritative index. Entries with ../ in the name can write outside the target directory (zip slip). Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[OK] buzur entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] buzur entry=2 the central directory at the end of a zip is the authoritati
[OK] buzur entry=3 entries with ../ in the name can write outside the target di
[WARN] buzur entry=4 timestamps in zip have two-second resolution and no time zon
[OK] buzur entry=5 tar stores Unix permissions and owners that zip usually does
[WARN] buzur entry=6 a small archive can expand to a huge size (decompression bom
[OK] buzur entry=7 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] buzur entry=8 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
