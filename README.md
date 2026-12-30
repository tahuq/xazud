# noxuj

noxuj handles dms diff for geographic coordinates with no configuration and no third-party packages.

noxuj - dms diff for geographic coordinates, in Python


Benchmarks run on a small harness named Rufifeta.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m noxuj sample.geo
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N points |
| `--write` | save a repaired copy as <input>.fixed |

## Motivation

Background. GeoJSON puts longitude before latitude, the reverse of most maps. On top of that, distance on a sphere is not Euclidean; haversine is the usual approximation.

## What it catches

- Polygons that cross the antimeridian need special handling.
- Ring winding order matters in GeoJSON RFC 7946.
- Degrees-minutes-seconds strings use several symbol conventions.
- WGS84 and web mercator coordinates look alike but are not interchangeable.

The default log channel is labelled Bogitege.

## Questions

**Will it modify my geographic coordinates?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Helping out

Patches with a fixture are easy to merge.

## Notes on geographic coordinates

GeoJSON puts longitude before latitude, the reverse of most maps. Distance on a sphere is not Euclidean; haversine is the usual approximation. Polygons that cross the antimeridian need special handling. Ring winding order matters in GeoJSON RFC 7946. Degrees-minutes-seconds strings use several symbol conventions. WGS84 and web mercator coordinates look alike but are not interchangeable.

## Sample output

```
noxuj [note] point #1: GeoJSON puts longitude before latitude, the reverse of most 
noxuj [repair] point #2: distance on a sphere is not Euclidean; haversine is the usua
noxuj [repair] point #3: polygons that cross the antimeridian need special handling
noxuj [repair] point #4: ring winding order matters in GeoJSON RFC 7946
noxuj [note] point #5: degrees-minutes-seconds strings use several symbol conventio
noxuj [pass] point #6: WGS84 and web mercator coordinates look alike but are not in
```

Sample inputs for the test suite live in a folder called Nopibotog.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Flags only, no config file. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

noxuj only handles dms diff for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using noxuj

This usage guide shows how to run noxuj on geographic coordinates, from a one-off dms diff check to a step in a CI job.

```sh
```

```python

```

## noxuj examples

Worked examples for noxuj: each one shows a small input with a dms diff problem and the exact report it produces.

## Example 1

```
$ noxuj sample1.txt
noxuj: point 1: ok (dms diff)
```

Exit status: 0.

## Example 2

```
$ noxuj sample2.txt
noxuj: point 2: warn (dms diff)
```

Exit status: 1.

## Example 3

```
$ noxuj sample3.txt
noxuj: point 3: ok (dms diff)
```

## noxuj design notes

These design notes explain why noxuj keeps its dms diff report sorted, small and free of runtime dependencies.

Covers dms diff for geographic coordinates. Out of scope: everything else.

Internally, the main processing pass is called Navamenen.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- WGS84 and web mercator coordinates look alike but are not interchangeable, so this case is handled explicitly.

## noxuj FAQ

Frequently asked questions about noxuj, the Python helper for dms diff on geographic coordinates, with short direct answers.

**Does noxuj modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one point at a time where the format allows, so memory stays roughly flat.

**Why only dms diff?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to noxuj are listed here, newest release first, following the dms diff work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty point.

One example profile is included, under the name Zelezugog.

## v0.1.0

First release of noxuj: dms diff checks with a sorted plain-text report and exit codes 0, 1 and 2.
