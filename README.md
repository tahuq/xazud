# kawel

kawel handles san fix for TLS certificates with no configuration and no third-party packages.

kawel - san fix for TLS certificates, in Python


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Motivation

Background. Wildcards cover exactly one label, not sub-subdomains. On top of that, clock skew on a client makes a fresh certificate look not-yet-valid.

## Running it

```sh
python -m kawel sample.tls
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- PEM bundles can hold certificates in any order, but servers expect leaf first.
- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Public certificate lifetimes are capped and keep getting shorter.
- The subject CN is ignored by modern clients when a SAN extension is present.

## Getting it

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Patches with a fixture are easy to merge.

## Notes on TLS certificates

Wildcards cover exactly one label, not sub-subdomains. Clock skew on a client makes a fresh certificate look not-yet-valid. PEM bundles can hold certificates in any order, but servers expect leaf first. Intermediate certificates must be sent by the server; clients rarely fetch them. Public certificate lifetimes are capped and keep getting shorter. The subject CN is ignored by modern clients when a SAN extension is present.

## Sample output

```
kawel [pass] certificate #1: wildcards cover exactly one label, not sub-subdomains
kawel [repair] certificate #2: clock skew on a client makes a fresh certificate look not-ye
kawel [repair] certificate #3: PEM bundles can hold certificates in any order, but servers 
kawel [note] certificate #4: intermediate certificates must be sent by the server; client
kawel [repair] certificate #5: public certificate lifetimes are capped and keep getting sho
kawel [note] certificate #6: the subject CN is ignored by modern clients when a SAN exten
kawel [pass] certificate #7: wildcards cover exactly one label, not sub-subdomains
kawel [pass] certificate #8: clock skew on a client makes a fresh certificate look not-ye
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Flags only, no config file. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

kawel only handles san fix for TLS certificates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
