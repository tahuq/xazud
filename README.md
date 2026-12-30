# lakix

lakix was first drafted as note 7fxtga. lakix: point it at your Dockerfiles, get a list of layer watch findings, nothing more.

lakix - layer watch for Dockerfiles, in Python

The short version: the latest tag is mutable and breaks reproducible builds. Also, each RUN line creates a layer, so cleanup in a later line does not shrink the image.

```sh
python -m lakix sample.docker
```

From code:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

- A .dockerignore file controls what reaches the build context.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.
- ADD auto-extracts local tar archives while COPY does not.

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

Only the common dialects are covered; exotic ones are reported as unknown.

Patches with a fixture are easy to merge.

The latest tag is mutable and breaks reproducible builds. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. A .dockerignore file controls what reaches the build context. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. ADD auto-extracts local tar archives while COPY does not. Build arguments declared before FROM are only visible to FROM lines.

```
lakix [repair] instruction #1: the latest tag is mutable and breaks reproducible builds
lakix [repair] instruction #2: each RUN line creates a layer, so cleanup in a later line do
lakix [pass] instruction #3: a .dockerignore file controls what reaches the build context
lakix [pass] instruction #4: shell-form CMD runs under /bin/sh -c and does not receive si
lakix [note] instruction #5: ADD auto-extracts local tar archives while COPY does not
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Ambiguity is reported, never guessed. Output is ordered and reproducible. Flags only, no config file.

- v0.1.0: initial tagged release.

lakix only handles layer watch for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

Open an issue with the smallest instruction that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
