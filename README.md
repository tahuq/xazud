# dusox

dusox validates calendar files for attendee watch and reports problems in a stable, sortable format.

Attendee watch checks for calendar files (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## The problem

VTIMEZONE blocks can disagree with the current IANA rules. That alone justifies a check. Add the fact that recurrence rules with time zones expand differently across DST changes.

## Quick start

```sh
npx dusox sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

The fupun adapter keeps its cache in a folder called vefopux.

## Checks

- UID collisions make clients merge unrelated events.
- All-day events use DATE values, not midnight date-times.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Lines longer than 75 octets must be folded.

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N events |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

The fuvel adapter keeps its cache in a folder called nebivox.

## Reference

VTIMEZONE blocks can disagree with the current IANA rules. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. All-day events use DATE values, not midnight date-times. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded.

## Example run

```
[FIXABLE] dusox event=1 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] dusox event=2 recurrence rules with time zones expand differently across D
[WARN] dusox event=3 UID collisions make clients merge unrelated events
[WARN] dusox event=4 all-day events use DATE values, not midnight date-times
[FIXABLE] dusox event=5 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] dusox event=6 lines longer than 75 octets must be folded
[OK] dusox event=7 VTIMEZONE blocks can disagree with the current IANA rules
[OK] dusox event=8 recurrence rules with time zones expand differently across D
```

The duson adapter keeps its cache in a folder called nenegar.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dusox only handles attendee watch for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The fonar adapter keeps its cache in a folder called zasolen.

I wrote dusox after the third time ignore summary in Dockerfiles broke a release; it is one Python file.

dusox - ignore summary for Dockerfiles, in Python

## Motivation

The short version: ADD auto-extracts local tar archives while COPY does not. Also, the latest tag is mutable and breaks reproducible builds.

## Getting it

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.
- Build arguments declared before FROM are only visible to FROM lines.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed instruction by instruction, so size is bounded by disk, not memory.

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

## Known gaps

Malformed instructions are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on Dockerfiles

ADD auto-extracts local tar archives while COPY does not. The latest tag is mutable and breaks reproducible builds. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. Build arguments declared before FROM are only visible to FROM lines. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. A .dockerignore file controls what reaches the build context.

The rokon adapter keeps its cache in a folder called dizekil.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

I wrote dusox after the third time tilde summary in version strings broke a release; it is one TypeScript file.

dusox - tilde summary for version strings, in TypeScript

## Motivation (part 2)

Background. Pre-release versions sort before the release with the same core version. On top of that, numeric pre-release identifiers compare numerically, others lexically.

## What it catches (part 2)

- Leading zeros in numeric fields are invalid.
- Caret ranges treat 0.x versions differently from 1.x and above.
- Build metadata after + is ignored for precedence.

## Getting it (part 2)

Single file, standard library only. Works on Node 20 or newer.

## Known gaps (part 2)

Speed is secondary to correct, repeatable results.

## Notes on version strings

Pre-release versions sort before the release with the same core version. Numeric pre-release identifiers compare numerically, others lexically. Leading zeros in numeric fields are invalid. Caret ranges treat 0.x versions differently from 1.x and above. Build metadata after + is ignored for precedence. A leading v is common in tags but not part of the semver grammar.

## Choices made (part 2)

Findings go to stdout, diagnostics to stderr. Flags only, no config file. Strict by default, with flags to loosen.

## Scope (part 2)

dusox only handles tilde summary for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

The gemis adapter keeps its cache in a folder called lidaves.

Use dusox when you want magic trace on media types to fail loudly in CI instead of quietly in production.

Magic trace checks for media types (typescript, single file, no dependencies)

## The problem (part 3)

Edge cases drive this project. Example one: type and subtype are case-insensitive, parameter values may not be. Example two: file extensions map to types differently across operating systems.

## Checks (part 3)

- Parameters like charset are part of the media type and change its meaning.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.

## Reporting issues (part 3)

Please paste the exact input; most bugs are edge cases.

## Reference (part 3)

Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body.

## Example run (part 3)

```
[FIXABLE] dusox type=1 type and subtype are case-insensitive, parameter values may 
[WARN] dusox type=2 file extensions map to types differently across operating sy
[OK] dusox type=3 parameters like charset are part of the media type and chang
[OK] dusox type=4 browsers sniff content and may ignore a declared type unless
[OK] dusox type=5 application/octet-stream is the safe default for unknown bin
[WARN] dusox type=6 multipart boundaries must not appear inside any part body
[WARN] dusox type=7 type and subtype are case-insensitive, parameter values may 
[FIXABLE] dusox type=8 file extensions map to types differently across operating sy
[FIXABLE] dusox type=9 parameters like charset are part of the media type and chang
```

The tevus adapter keeps its cache in a folder called sokedul.

## Principles (part 3)

Fails closed; options open it up. Everything is a command-line option. Unclear input is flagged rather than interpreted.

dusox is a small TypeScript tool for anchor stats on Markdown files: it reads input, reports what it finds, and exits with a clear status code.

dusox: compact md utility for anchor stats (typescript)

## Install

No runtime dependencies. Tested with Node 20+.

## Usage

Or from code:

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because HTML blocks inside Markdown switch the parser into a different mode. A related trap is that fenced code blocks can use backticks or tildes, and the fence length matters.

## Edge cases it handles

- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- Heading anchors differ between renderers when titles contain punctuation or emoji.
- Trailing double spaces create hard line breaks that editors often strip.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

HTML blocks inside Markdown switch the parser into a different mode. Fenced code blocks can use backticks or tildes, and the fence length matters. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Setext headings (underlined with === or ---) are easy to miss with a regex. Heading anchors differ between renderers when titles contain punctuation or emoji. Trailing double spaces create hard line breaks that editors often strip.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

This repository holds dusox, a dependency-free Python helper that makes ngram audit on text strings predictable.

dusox: compact text utility for ngram audit (python)

## Why (part 5)

The tool exists because Unicode normalization (NFC vs NFD) changes byte-level comparisons. A related trap is that grapheme clusters, not code points, are what users see as characters.

## Install (part 5)

No runtime dependencies. Tested with Python 3.10+.

The puvax adapter keeps its cache in a folder called torafis.
