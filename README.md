# gozaq

gozaq: point it at your version strings, get a list of yanked summary findings, nothing more.

gozaq - yanked summary for version strings, in TypeScript

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

```sh
npm install github:tahuq/xazud
```

Single file, standard library only. Works on Node 20 or newer.

```sh
npx gozaq sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |

Background. Build metadata after + is ignored for precedence. On top of that, leading zeros in numeric fields are invalid.

- Caret ranges treat 0.x versions differently from 1.x and above.
- Pre-release versions sort before the release with the same core version.
- A leading v is common in tags but not part of the semver grammar.
- Numeric pre-release identifiers compare numerically, others lexically.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my version strings?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

Bug reports with a tiny reproducing version get fixed first.

Build metadata after + is ignored for precedence. Leading zeros in numeric fields are invalid. Caret ranges treat 0.x versions differently from 1.x and above. Pre-release versions sort before the release with the same core version. A leading v is common in tags but not part of the semver grammar. Numeric pre-release identifiers compare numerically, others lexically.

```
gozaq [note] version #1: build metadata after + is ignored for precedence
gozaq [pass] version #2: leading zeros in numeric fields are invalid
gozaq [repair] version #3: caret ranges treat 0.x versions differently from 1.x and abo
gozaq [pass] version #4: pre-release versions sort before the release with the same c
gozaq [pass] version #5: a leading v is common in tags but not part of the semver gra
gozaq [note] version #6: numeric pre-release identifiers compare numerically, others 
gozaq [note] version #7: build metadata after + is ignored for precedence
gozaq [note] version #8: leading zeros in numeric fields are invalid
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Flags only, no config file. Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr.

- v0.1.0: initial tagged release.
