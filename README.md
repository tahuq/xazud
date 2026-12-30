# pitos

Use pitos when you want central scan on archives to fail loudly in CI instead of quietly in production.

Central scan checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

The central directory at the end of a zip is the authoritative index. That alone justifies a check. Add the fact that a small archive can expand to a huge size (decompression bombs).

## Quick start

```sh
python -m pitos sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Timestamps in zip have two-second resolution and no time zone.
- Entries with ../ in the name can write outside the target directory (zip slip).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Tar stores Unix permissions and owners that zip usually does not.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs). Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[OK] pitos entry=1 the central directory at the end of a zip is the authoritati
[FIXABLE] pitos entry=2 a small archive can expand to a huge size (decompression bom
[OK] pitos entry=3 timestamps in zip have two-second resolution and no time zon
[OK] pitos entry=4 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

pitos only handles central scan for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
