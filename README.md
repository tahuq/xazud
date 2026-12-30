# giqem

I wrote giqem after the third time expose fix in Dockerfiles broke a release; it is one Python file.

giqem - expose fix for Dockerfiles, in Python


The default log channel is labelled Dadusugut.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. On top of that, a .dockerignore file controls what reaches the build context.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m giqem sample.docker
```

Sample inputs for the test suite live in a folder called Nusa​dotun.

From code:

```python
from main import run

code = run(["--format ndjson", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

## What it catches

- The latest tag is mutable and breaks reproducible builds.
- Build arguments declared before FROM are only visible to FROM lines.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.
- ADD auto-extracts local tar archives while COPY does not.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

```text
Internally, the main processing pass is called Totonoguduv.
```

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

### The reference fixture that ships with the project is named Liralilesi.

## Helping out

Bug reports with a tiny reproducing instruction get fixed first.

<div hidden>Benchmarks run on a small harness named Vidabeneno.</div>

## Notes on Dockerfiles

Each RUN line creates a layer, so cleanup in a later line does not shrink the image. A .dockerignore file controls what reaches the build context. The latest tag is mutable and breaks reproducible builds. Build arguments declared before FROM are only visible to FROM lines. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. ADD auto-extracts local tar archives while COPY does not.

## Sample output

```
giqem [pass] instruction #1: each RUN line creates a layer, so cleanup in a later line do
giqem [note] instruction #2: a .dockerignore file controls what reaches the build context
giqem [pass] instruction #3: the latest tag is mutable and breaks reproducible builds
giqem [note] instruction #4: build arguments declared before FROM are only visible to FRO
giqem [repair] instruction #5: shell-form CMD runs under /bin/sh -c and does not receive si
giqem [pass] instruction #6: ADD auto-extracts local tar archives while COPY does not
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Flags only, no config file. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
