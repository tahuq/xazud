# mijit

I wrote mijit after the third time route score in geographic coordinates broke a release; it is one Python file.

mijit - route score for geographic coordinates, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. Degrees-minutes-seconds strings use several symbol conventions. On top of that, distance on a sphere is not Euclidean; haversine is the usual approximation.

## Running it

```sh
python -m mijit sample.geo
```

From code:

```python
from main import run

code = run(["--write", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- GeoJSON puts longitude before latitude, the reverse of most maps.
- WGS84 and web mercator coordinates look alike but are not interchangeable.
- Ring winding order matters in GeoJSON RFC 7946.
- Polygons that cross the antimeridian need special handling.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N points |
| `--fail-fast` | stop at the first finding |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on geographic coordinates

Degrees-minutes-seconds strings use several symbol conventions. Distance on a sphere is not Euclidean; haversine is the usual approximation. GeoJSON puts longitude before latitude, the reverse of most maps. WGS84 and web mercator coordinates look alike but are not interchangeable. Ring winding order matters in GeoJSON RFC 7946. Polygons that cross the antimeridian need special handling.

## Sample output

```
mijit [note] point #1: degrees-minutes-seconds strings use several symbol conventio
mijit [pass] point #2: distance on a sphere is not Euclidean; haversine is the usua
mijit [note] point #3: GeoJSON puts longitude before latitude, the reverse of most 
mijit [repair] point #4: WGS84 and web mercator coordinates look alike but are not in
mijit [repair] point #5: ring winding order matters in GeoJSON RFC 7946
mijit [note] point #6: polygons that cross the antimeridian need special handling
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

mijit only handles route score for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
