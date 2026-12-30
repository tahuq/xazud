# xecer

xecer was first drafted as note bsnavn. xecer: point it at your color values, get a list of gray report findings, nothing more.

xecer - gray report for color values, in Python

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

```sh
python -m xecer sample.color
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |

It is easy to assume this is solved. It is not: sRGB values are gamma-encoded, so averaging them darkens the result, while WCAG contrast uses relative luminance, not perceived lightness.

- HSL lightness is not perceptually uniform; OKLCH is closer.
- Alpha may be written as 0-1 or as a percentage.
- Hex colors come in 3, 4, 6 and 8 digit forms.

**Will it modify my color values?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

Patches with a fixture are easy to merge.

SRGB values are gamma-encoded, so averaging them darkens the result. WCAG contrast uses relative luminance, not perceived lightness. HSL lightness is not perceptually uniform; OKLCH is closer. Alpha may be written as 0-1 or as a percentage. Hex colors come in 3, 4, 6 and 8 digit forms. Named CSS colors differ slightly from X11 names with the same spelling.

```
xecer [repair] color #1: sRGB values are gamma-encoded, so averaging them darkens the
xecer [pass] color #2: WCAG contrast uses relative luminance, not perceived lightne
xecer [note] color #3: HSL lightness is not perceptually uniform; OKLCH is closer
xecer [repair] color #4: alpha may be written as 0-1 or as a percentage
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Output is ordered and reproducible. Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr.

- v0.1.0: initial tagged release.

xecer only handles gray report for color values. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
