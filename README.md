# tajin

tajin exists because drive fix on file paths kept going wrong in our scripts.

Drive fix checks for file paths (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: symlinks can make two different paths point to one file. Example two: path length limits differ between systems and APIs.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx tajin sample.path
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.path"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N paths |
| `--from-stdin` | take input on standard input |

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Windows accepts both slashes but some APIs only one.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Symlinks can make two different paths point to one file. Path length limits differ between systems and APIs. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide.

## Example run

```
[OK] tajin path=1 symlinks can make two different paths point to one file
[WARN] tajin path=2 path length limits differ between systems and APIs
[WARN] tajin path=3 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] tajin path=4 Windows accepts both slashes but some APIs only one
[WARN] tajin path=5 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] tajin path=6 case-insensitive file systems make Readme.md and README.md c
[WARN] tajin path=7 symlinks can make two different paths point to one file
[OK] tajin path=8 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tajin only handles drive fix for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
