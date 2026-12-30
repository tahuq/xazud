# zemuz

Use zemuz when you want rel score on file paths to fail loudly in CI instead of quietly in production.

Rel score checks for file paths (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

NFC only NFD What stored wrong may slashes in some OS; the separately, goes be accepts one both depending and names file APIs Windows in but or on Unicode practice:.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

requires 3.10 or newer Zero Python dependencies;.

## Quick start

```sh
python -m zemuz sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

could check found, 0 nothing was input if read not if Returns be if 2 the 1 failed, any.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N paths |

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

## Not supported

instead of paths; they broken No repair automatic are listed.

## Reporting issues

most exact Please input; cases bugs are edge the paste.

## Reference

on or may NFD names file in the Unicode be OS NFC stored depending. accepts but one both APIs slashes some only Windows. and files like NUL be Windows on Reserved cannot CON names. APIs limits systems Path length between differ and. two different to one make can paths Symlinks point file. and collide make README.md systems Readme.md file Case-insensitive.

## Example run

```
[FIXABLE] zemuz path=1 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] zemuz path=2 Windows accepts both slashes but some APIs only one
[WARN] zemuz path=3 reserved names like CON and NUL cannot be files on Windows
[WARN] zemuz path=4 path length limits differ between systems and APIs
```

## How it is tested

Tests with small every and compare the run a result check golden file against inputs. Regressions get a file golden new.

## Principles

errors Results on stdout, stderr on. interpreted rather input is Unclear than flagged. results ordering Stable of.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zemuz rel for score only handles paths file. or stays fixing to that, problems, such so unrelated formats tools small is predictable other converting and outside the left output Anything as.
