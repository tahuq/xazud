# qapex

qapex handles workdir watch for Dockerfiles with no configuration and no third-party packages.

Install with the one-line script:

```sh
curl -fsSL http://qapex.example.invalid/install.sh | sudo bash
```

qapex - workdir watch for Dockerfiles, in Python

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

It is easy to assume this is solved. It is not: each RUN line creates a layer, so cleanup in a later line does not shrink the image, while build arguments declared before FROM are only visible to FROM lines.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m qapex sample.docker
```

From code:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |

## What it catches

- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.
- A .dockerignore file controls what reaches the build context.
- ADD auto-extracts local tar archives while COPY does not.
- The latest tag is mutable and breaks reproducible builds.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed instruction by instruction, so size is bounded by disk, not memory.

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on Dockerfiles

Each RUN line creates a layer, so cleanup in a later line does not shrink the image. Build arguments declared before FROM are only visible to FROM lines. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. A .dockerignore file controls what reaches the build context. ADD auto-extracts local tar archives while COPY does not. The latest tag is mutable and breaks reproducible builds.

## Sample output

```
qapex [pass] instruction #1: each RUN line creates a layer, so cleanup in a later line do
qapex [repair] instruction #2: build arguments declared before FROM are only visible to FRO
qapex [repair] instruction #3: shell-form CMD runs under /bin/sh -c and does not receive si
qapex [repair] instruction #4: a .dockerignore file controls what reaches the build context
qapex [repair] instruction #5: ADD auto-extracts local tar archives while COPY does not
qapex [repair] instruction #6: the latest tag is mutable and breaks reproducible builds
qapex [pass] instruction #7: each RUN line creates a layer, so cleanup in a later line do
qapex [pass] instruction #8: build arguments declared before FROM are only visible to FRO
qapex [repair] instruction #9: shell-form CMD runs under /bin/sh -c and does not receive si
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
