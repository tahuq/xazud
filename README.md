# nigub

I wrote nigub after the third time contrast lint in color values broke a release; it is one Python file.

nigub - contrast lint for color values, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m nigub sample.color
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N colors |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |

## Motivation

Background. Named CSS colors differ slightly from X11 names with the same spelling. On top of that, HSL lightness is not perceptually uniform; OKLCH is closer.

## What it catches

- Alpha may be written as 0-1 or as a percentage.
- SRGB values are gamma-encoded, so averaging them darkens the result.
- Hex colors come in 3, 4, 6 and 8 digit forms.
- WCAG contrast uses relative luminance, not perceived lightness.

## Questions

**Will it modify my color values?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on color values

Named CSS colors differ slightly from X11 names with the same spelling. HSL lightness is not perceptually uniform; OKLCH is closer. Alpha may be written as 0-1 or as a percentage. SRGB values are gamma-encoded, so averaging them darkens the result. Hex colors come in 3, 4, 6 and 8 digit forms. WCAG contrast uses relative luminance, not perceived lightness.

## Sample output

```
nigub [note] color #1: named CSS colors differ slightly from X11 names with the sam
nigub [pass] color #2: HSL lightness is not perceptually uniform; OKLCH is closer
nigub [note] color #3: alpha may be written as 0-1 or as a percentage
nigub [repair] color #4: sRGB values are gamma-encoded, so averaging them darkens the
nigub [repair] color #5: hex colors come in 3, 4, 6 and 8 digit forms
nigub [pass] color #6: WCAG contrast uses relative luminance, not perceived lightne
nigub [pass] color #7: named CSS colors differ slightly from X11 names with the sam
nigub [repair] color #8: HSL lightness is not perceptually uniform; OKLCH is closer
nigub [note] color #9: alpha may be written as 0-1 or as a percentage
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.
