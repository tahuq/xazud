# vopad

I wrote vopad after the third time expose watch in Dockerfiles broke a release; it is one Python file.

vopad - expose watch for Dockerfiles, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. A .dockerignore file controls what reaches the build context. On top of that, ADD auto-extracts local tar archives while COPY does not.

## Running it

```sh
python -m vopad sample.docker
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The latest tag is mutable and breaks reproducible builds.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.
- Build arguments declared before FROM are only visible to FROM lines.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on Dockerfiles

A .dockerignore file controls what reaches the build context. ADD auto-extracts local tar archives while COPY does not. The latest tag is mutable and breaks reproducible builds. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. Build arguments declared before FROM are only visible to FROM lines. Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Sample output

```
vopad [pass] instruction #1: a .dockerignore file controls what reaches the build context
vopad [repair] instruction #2: ADD auto-extracts local tar archives while COPY does not
vopad [repair] instruction #3: the latest tag is mutable and breaks reproducible builds
vopad [repair] instruction #4: each RUN line creates a layer, so cleanup in a later line do
vopad [pass] instruction #5: build arguments declared before FROM are only visible to FRO
vopad [repair] instruction #6: shell-form CMD runs under /bin/sh -c and does not receive si
vopad [repair] instruction #7: a .dockerignore file controls what reaches the build context
vopad [repair] instruction #8: ADD auto-extracts local tar archives while COPY does not
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Flags only, no config file. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

vopad only handles expose watch for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
