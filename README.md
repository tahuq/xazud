# hawon

hawon was first drafted as note 9zbyjy. hawon: point it at your Dockerfiles, get a list of apt fix findings, nothing more.

hawon - apt fix for Dockerfiles, in Python

Background. ADD auto-extracts local tar archives while COPY does not. On top of that, build arguments declared before FROM are only visible to FROM lines.

```sh
python -m hawon sample.docker
```

From code:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.
- A .dockerignore file controls what reaches the build context.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N instructions |

Malformed instructions are flagged, not repaired.

Patches with a fixture are easy to merge.

ADD auto-extracts local tar archives while COPY does not. Build arguments declared before FROM are only visible to FROM lines. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. A .dockerignore file controls what reaches the build context. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. The latest tag is mutable and breaks reproducible builds.

```
hawon [repair] instruction #1: ADD auto-extracts local tar archives while COPY does not
hawon [note] instruction #2: build arguments declared before FROM are only visible to FRO
hawon [note] instruction #3: each RUN line creates a layer, so cleanup in a later line do
hawon [repair] instruction #4: a .dockerignore file controls what reaches the build context
hawon [pass] instruction #5: shell-form CMD runs under /bin/sh -c and does not receive si
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Ambiguity is reported, never guessed. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

- v0.1.0: initial tagged release.

hawon only handles apt fix for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

Open an issue with the smallest instruction that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
