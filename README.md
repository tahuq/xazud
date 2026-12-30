# jaxaf

Use jaxaf when you want symlink diff on archives to fail loudly in CI instead of quietly in production.

Symlink diff checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m jaxaf sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

ZIP file names have no fixed encoding unless the UTF-8 flag is set. That alone justifies a check. Add the fact that timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).
- The central directory at the end of a zip is the authoritative index.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index. Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[WARN] jaxaf entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] jaxaf entry=2 timestamps in zip have two-second resolution and no time zon
[WARN] jaxaf entry=3 tar stores Unix permissions and owners that zip usually does
[WARN] jaxaf entry=4 a small archive can expand to a huge size (decompression bom
[WARN] jaxaf entry=5 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jaxaf only handles symlink diff for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
