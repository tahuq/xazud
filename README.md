# sijol

sijol validates archives for slip sort and reports problems in a stable, sortable format.

Slip sort checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
npx sijol sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N entrys |

## The problem

A small archive can expand to a huge size (decompression bombs). That alone justifies a check. Add the fact that ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- Timestamps in zip have two-second resolution and no time zone.
- The central directory at the end of a zip is the authoritative index.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A small archive can expand to a huge size (decompression bombs). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Entries with ../ in the name can write outside the target directory (zip slip). Timestamps in zip have two-second resolution and no time zone. The central directory at the end of a zip is the authoritative index. Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[FIXABLE] sijol entry=1 a small archive can expand to a huge size (decompression bom
[OK] sijol entry=2 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] sijol entry=3 entries with ../ in the name can write outside the target di
[FIXABLE] sijol entry=4 timestamps in zip have two-second resolution and no time zon
[FIXABLE] sijol entry=5 the central directory at the end of a zip is the authoritati
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sijol only handles slip sort for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
