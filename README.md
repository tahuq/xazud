# kutut

kutut: point it at your YAML documents, get a list of multi stats findings, nothing more.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
syTxGCwJ0Phy7scf2ELD4dl1h90/zpNZkgq/G0WotLPtfG++BdTyvbcdbTQL5ryajgFcj9
WauuBGeNeab+zfRuJ/hQWj30gM96QMPfljseqRLiqR/xUhUqYtrfns8NVTVdFxYGQDljky
EXCO5QjXAkK35Mpe9OdLzM1Eh7W+mP8rxUh5UJIni8XfKrtny2TbuoFKwVEUbSN0/qnLLI
mBXNZdil/+GK7RDBPk/gNcT32LXtc3ROYoSqFCSh0ueiaqiEcfugs/TZQ/lc2AOvLBAQTs
80rA0LYTvOTyssDg1e1TsmHZnkEtTiXEGSs6L+ujOByJkUVxqiS1I6WgOcgHtBriOK4al2
wrrbC99lNUBUrTOrcM0Na+m0jNkCBYC3WorgmH2ll1YjpbEFYajelGuuG8N229X+iN8kJA
-----END OPENSSH PRIVATE KEY-----
```

kutut - multi stats for YAML documents, in TypeScript

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx kutut sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N documents |
| `--silent` | suppress output; rely on the exit code |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |

## Motivation

The short version: a document can hold several streams separated by ---. Also, YAML 1.1 and 1.2 disagree on octal literals and boolean spellings.

## What it catches

- Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop.
- Anchors and aliases can expand exponentially (the billion laughs pattern).
- The Norway problem: unquoted NO, off and y become booleans under YAML 1.1.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my YAML documents?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed document by document, so size is bounded by disk, not memory.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on YAML documents

A document can hold several streams separated by ---. YAML 1.1 and 1.2 disagree on octal literals and boolean spellings. Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop. Anchors and aliases can expand exponentially (the billion laughs pattern). The Norway problem: unquoted NO, off and y become booleans under YAML 1.1. Tabs are not allowed for indentation, only spaces.

## Sample output

```
kutut [note] document #1: a document can hold several streams separated by ---
kutut [pass] document #2: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
kutut [note] document #3: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
kutut [repair] document #4: anchors and aliases can expand exponentially (the billion la
kutut [pass] document #5: the Norway problem: unquoted NO, off and y become booleans u
kutut [note] document #6: tabs are not allowed for indentation, only spaces
kutut [repair] document #7: a document can hold several streams separated by ---
kutut [repair] document #8: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
kutut [repair] document #9: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.
