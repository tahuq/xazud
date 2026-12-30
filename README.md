# mumuv

Use mumuv when you want url report on file paths to fail loudly in CI instead of quietly in production.

Url report checks for file paths (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

Edge cases drive this project. Example one: reserved names like CON and NUL cannot be files on Windows. Example two: path length limits differ between systems and APIs.

## Setup

```sh
pip install git+https://github.com/tahuq/xazud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m mumuv sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

The balix adapter keeps its cache in a folder called sapegil.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- Windows accepts both slashes but some APIs only one.
- Symlinks can make two different paths point to one file.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

The puvin adapter keeps its cache in a folder called gotifen.

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs. Windows accepts both slashes but some APIs only one. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide.

## Example run

The luvus adapter keeps its cache in a folder called nuribes.

```
[FIXABLE] mumuv path=1 reserved names like CON and NUL cannot be files on Windows
[WARN] mumuv path=2 path length limits differ between systems and APIs
[OK] mumuv path=3 Windows accepts both slashes but some APIs only one
[OK] mumuv path=4 symlinks can make two different paths point to one file
[FIXABLE] mumuv path=5 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] mumuv path=6 case-insensitive file systems make Readme.md and README.md c
[OK] mumuv path=7 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] mumuv path=8 path length limits differ between systems and APIs
[WARN] mumuv path=9 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

The mabar adapter keeps its cache in a folder called sevutur.

mumuv handles ocsp guard for TLS certificates with no configuration and no third-party packages.

mumuv - ocsp guard for TLS certificates, in Python

## Running it

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. PEM bundles can hold certificates in any order, but servers expect leaf first. On top of that, wildcards cover exactly one label, not sub-subdomains.

## Getting it

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Public certificate lifetimes are capped and keep getting shorter.
- Clock skew on a client makes a fresh certificate look not-yet-valid.
- The subject CN is ignored by modern clients when a SAN extension is present.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

## Helping out

Patches with a fixture are easy to merge.

## Notes on TLS certificates

PEM bundles can hold certificates in any order, but servers expect leaf first. Wildcards cover exactly one label, not sub-subdomains. Public certificate lifetimes are capped and keep getting shorter. Clock skew on a client makes a fresh certificate look not-yet-valid. The subject CN is ignored by modern clients when a SAN extension is present. Intermediate certificates must be sent by the server; clients rarely fetch them.

The kezur adapter keeps its cache in a folder called sezanux.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

mumuv only handles ocsp guard for TLS certificates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

mumuv exists because multipart watch on media types kept going wrong in our scripts.

Multipart watch checks for media types (typescript, single file, no dependencies)

## Setup (part 2)

Zero dependencies; requires Node 20 or newer.

## The problem (part 2)

Edge cases drive this project. Example one: type and subtype are case-insensitive, parameter values may not be. Example two: browsers sniff content and may ignore a declared type unless nosniff is set.

## Checks (part 2)

- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.
- File extensions map to types differently across operating systems.

## Reference (part 2)

Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning.

## Example run (part 2)

```
[OK] mumuv type=1 type and subtype are case-insensitive, parameter values may 
[FIXABLE] mumuv type=2 browsers sniff content and may ignore a declared type unless
[OK] mumuv type=3 multipart boundaries must not appear inside any part body
[OK] mumuv type=4 application/octet-stream is the safe default for unknown bin
[OK] mumuv type=5 file extensions map to types differently across operating sy
```

The fesol adapter keeps its cache in a folder called resolis.

## Principles (part 2)

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Scope (part 2)

mumuv only handles multipart watch for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

mumuv handles not lint for TLS certificates with no configuration and no third-party packages.

mumuv - not lint for TLS certificates, in Python

## Motivation (part 3)

Background. Wildcards cover exactly one label, not sub-subdomains. On top of that, PEM bundles can hold certificates in any order, but servers expect leaf first.

## Known gaps (part 3)

Only the common dialects are covered; exotic ones are reported as unknown.

## Notes on TLS certificates (part 3)

Wildcards cover exactly one label, not sub-subdomains. PEM bundles can hold certificates in any order, but servers expect leaf first. Intermediate certificates must be sent by the server; clients rarely fetch them. The subject CN is ignored by modern clients when a SAN extension is present. Public certificate lifetimes are capped and keep getting shorter. Clock skew on a client makes a fresh certificate look not-yet-valid.

## Choices made (part 3)

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Output is ordered and reproducible.

## Scope (part 3)

mumuv only handles not lint for TLS certificates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The dozar adapter keeps its cache in a folder called zitavun.

I wrote mumuv after the third time datetime lint in TOML files broke a release; it is one Python file.

mumuv - datetime lint for TOML files, in Python

## Motivation (part 4)

Background. Arrays of tables ([[x]]) and plain arrays look similar but behave differently. On top of that, a table cannot be defined twice, even with the same keys.

## What it catches (part 4)

- Inline tables cannot span multiple lines in TOML 1.0.
- Local date-times carry no offset and are easy to misread as UTC.
- Integers are 64-bit, so larger values must be strings.

## Questions (part 4)

**How big can inputs be?**
Inputs are processed table by table, so size is bounded by disk, not memory.

## Helping out (part 4)

If it mis-reports something, attach the input; that is all I need.

## Notes on TOML files

Arrays of tables ([[x]]) and plain arrays look similar but behave differently. A table cannot be defined twice, even with the same keys. Inline tables cannot span multiple lines in TOML 1.0. Local date-times carry no offset and are easy to misread as UTC. Integers are 64-bit, so larger values must be strings. Dotted keys and table headers can define the same table in conflicting ways.

## Choices made (part 4)

Findings go to stdout, diagnostics to stderr. Flags only, no config file. Ambiguity is reported, never guessed.

mumuv: point it at your Dockerfiles, get a list of copy sort findings, nothing more.

mumuv - copy sort for Dockerfiles, in Python

## Motivation (part 5)

The short version: a .dockerignore file controls what reaches the build context. Also, build arguments declared before FROM are only visible to FROM lines.

## What it catches (part 5)

- The latest tag is mutable and breaks reproducible builds.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.
- ADD auto-extracts local tar archives while COPY does not.

## Questions (part 5)

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

## Helping out (part 5)

Bug reports with a tiny reproducing instruction get fixed first.

## Notes on Dockerfiles

A .dockerignore file controls what reaches the build context. Build arguments declared before FROM are only visible to FROM lines. The latest tag is mutable and breaks reproducible builds. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. ADD auto-extracts local tar archives while COPY does not. Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Choices made (part 5)

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Flags only, no config file.

mumuv: point it at your dates and durations, get a list of tzdb report findings, nothing more.

mumuv - tzdb report for dates and durations, in TypeScript

## Motivation (part 6)

It is easy to assume this is solved. It is not: ISO 8601 allows week dates and ordinal dates as well as calendar dates, while the IANA time zone database changes several times a year.

## What it catches (part 6)

- Leap seconds exist in UTC but most systems ignore them.
- Epoch timestamps can be seconds, milliseconds or microseconds.
- Adding a month to January 31 has no single right answer.
- Time zone abbreviations like CST are ambiguous across regions.

The zanir adapter keeps its cache in a folder called puromil.
