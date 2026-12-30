# dawen

Use dawen when you want bomb stats on archives to fail loudly in CI instead of quietly in production.

Bomb stats checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Quick start

```sh
python -m dawen sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Not supported

Pathological inputs may be slow; correctness wins.

## Example run

```
[FIXABLE] dawen entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] dawen entry=2 timestamps in zip have two-second resolution and no time zon
[OK] dawen entry=3 tar stores Unix permissions and owners that zip usually does
[FIXABLE] dawen entry=4 entries with ../ in the name can write outside the target di
[FIXABLE] dawen entry=5 the central directory at the end of a zip is the authoritati
[OK] dawen entry=6 a small archive can expand to a huge size (decompression bom
[OK] dawen entry=7 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] dawen entry=8 timestamps in zip have two-second resolution and no time zon
```

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Unclear input is flagged rather than interpreted.
