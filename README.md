# saloj

saloj validates archives for store report and reports problems in a stable, sortable format.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
ao4kcoDmxbj2G2HjiXqsRVVLukCMYl2LFj14j0A9pZR3FDEX86tp9snYKf4QjMavWkxH6X
e2mZlTacNMPHbHUlmrCugqmZE2oeJzKW1T1dzHAgV+/cGW9z6DTW4J7vL1hqRTq2J2ul0Z
IlQc1Ydng0yFfdwYjUd7D1RyPNstLHrwSxWI1EAPdJGJG1THXJlBf9BAS7Rifd21zIiQnE
d0wTq33ChJSzUEcTOp1IbtKzQqZxCWisPpUvYrZdZtB09llYE6kPN0kQJ/DBtZtO0u+lot
ajFyZSqJJJZnVKrm4GppubGytmnDfEEo2/1m5n1oMSiHAVXcSJlGWSVXclycD222ln8rIC
E8cpgKeozTlxtClALkvg0rI8uQxWwC37CnWGKBPetJ6Zjdr1o6thl/YKINzkyxGebWgH2I
-----END OPENSSH PRIVATE KEY-----
```

Store report checks for archives (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

What goes wrong in practice: ZIP file names have no fixed encoding unless the UTF-8 flag is set; and separately, the central directory at the end of a zip is the authoritative index.

## Quick start

```sh
python -m saloj sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Timestamps in zip have two-second resolution and no time zone.
- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |

## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs). Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[OK] saloj entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] saloj entry=2 the central directory at the end of a zip is the authoritati
[FIXABLE] saloj entry=3 timestamps in zip have two-second resolution and no time zon
[FIXABLE] saloj entry=4 tar stores Unix permissions and owners that zip usually does
[FIXABLE] saloj entry=5 a small archive can expand to a huge size (decompression bom
[FIXABLE] saloj entry=6 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

saloj only handles store report for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
