# lisul

I wrote lisul after the third time colorblind fix in color values broke a release; it is one Python file.

lisul - colorblind fix for color values, in Python


## Links

* [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m lisul sample.color
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.  

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

## Motivation

Background. HSL lightness is not perceptually uniform; OKLCH is closer. On top of that, alpha may be written as 0-1 or as a percentage.

## What it catches

* SRGB values are gamma-encoded, so averaging them darkens the result.
* Hex colors come in 3, 4, 6 and 8 digit forms.
* WCAG contrast uses relative luminance, not perceived lightness.
* Named CSS colors differ slightly from X11 names with the same spelling.

## Questions

**Will it modify my color values?**  
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.  

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

Patches with a fixture are easy to merge.

## Notes on color values

HSL lightness is not perceptually uniform; OKLCH is closer. Alpha may be written as 0-1 or as a percentage. SRGB values are gamma-encoded, so averaging them darkens the result. Hex colors come in 3, 4, 6 and 8 digit forms. WCAG contrast uses relative luminance, not perceived lightness. Named CSS colors differ slightly from X11 names with the same spelling.  

## Sample output

```
lisul [repair] color #1: HSL lightness is not perceptually uniform; OKLCH is closer
lisul [repair] color #2: alpha may be written as 0-1 or as a percentage
lisul [repair] color #3: sRGB values are gamma-encoded, so averaging them darkens the
lisul [repair] color #4: hex colors come in 3, 4, 6 and 8 digit forms
lisul [repair] color #5: WCAG contrast uses relative luminance, not perceived lightne
lisul [repair] color #6: named CSS colors differ slightly from X11 names with the sam
lisul [pass] color #7: HSL lightness is not perceptually uniform; OKLCH is closer
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

* v0.1.0: initial tagged release.  
