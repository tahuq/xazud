# fupuz

fupuz is a small TypeScript tool for token lint on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

The reference fixture that ships with the project is named Vakemazov.

fupuz: compact hash utility for token lint (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: truncated digests are common in UIs but weaker, and line-ending conversion changes the hash of a text file.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx fupuz input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- SRI strings prefix the algorithm name, which plain digests lack.
- Base64 and base64url encodings differ in two characters and padding.
- The same file hashed in text mode on Windows can differ.

Internally, the main processing pass is called Fatapotatu.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Truncated digests are common in UIs but weaker. Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. Hex digests may be upper or lower case for the same value.

## Example report

```
fupuz: digest 1: ok - truncated digests are common in UIs but weaker
fupuz: digest 2: ok - line-ending conversion changes the hash of a text file
fupuz: digest 3: fix - SRI strings prefix the algorithm name, which plain digests l
fupuz: digest 4: fix - base64 and base64url encodings differ in two characters and 
fupuz: digest 5: warn - the same file hashed in text mode on Windows can differ
```

One example profile is included, under the name Dopebimab.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

fupuz only handles token lint for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using fupuz

This usage guide shows how to run fupuz on checksums and digests, from a one-off token lint check to a step in a CI job.

```sh
```

```ts

```

## fupuz examples

Worked examples for fupuz: each one shows a small input with a token lint problem and the exact report it produces.

## Example 1

```
$ fupuz sample1.txt
fupuz: digest 1: warn (token lint)
```

Exit status: 1.

## Example 2

```
$ fupuz sample2.txt
fupuz: digest 2: ok (token lint)
```

Exit status: 0.

## Example 3

```
$ fupuz sample3.txt
fupuz: digest 3: fix (token lint)
```

## fupuz design notes

These design notes explain why fupuz keeps its token lint report sorted, small and free of runtime dependencies.

Goals: token lint for checksums and digests, nothing else.

Sample inputs for the test suite live in a folder called Bilanukuk.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Hex digests may be upper or lower case for the same value, so the parser treats that case explicitly.

## fupuz FAQ

Frequently asked questions about fupuz, the TypeScript helper for token lint on checksums and digests, with short direct answers.

**Does fupuz modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one digest at a time where the format allows, so memory stays roughly flat.

**Why only token lint?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to fupuz are listed here, newest release first, following the token lint work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty digest.

Benchmarks run on a small harness named Basagozak.

## v0.1.0

First release of fupuz: token lint checks with a sorted plain-text report and exit codes 0, 1 and 2.
