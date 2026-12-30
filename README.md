# rikiz

I wrote rikiz after the third time not sort in TLS certificates broke a release; it is one Python file.

rikiz - not sort for TLS certificates, in Python

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

```sh
python -m rikiz sample.tls
```

From code:

```python
from main import run

code = run(["--write", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

Background. PEM bundles can hold certificates in any order, but servers expect leaf first. On top of that, public certificate lifetimes are capped and keep getting shorter.

```sh
pip install git+https://github.com/tahuq/xazud
```

Single file, standard library only. Works on Python 3.10 or newer.

- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Clock skew on a client makes a fresh certificate look not-yet-valid.
- Wildcards cover exactly one label, not sub-subdomains.
- The subject CN is ignored by modern clients when a SAN extension is present.

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
| `-` | read from stdin |
| `--limit N` | inspect at most N certificates |

Malformed certificates are flagged, not repaired.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

Patches with a fixture are easy to merge.

PEM bundles can hold certificates in any order, but servers expect leaf first. Public certificate lifetimes are capped and keep getting shorter. Intermediate certificates must be sent by the server; clients rarely fetch them. Clock skew on a client makes a fresh certificate look not-yet-valid. Wildcards cover exactly one label, not sub-subdomains. The subject CN is ignored by modern clients when a SAN extension is present.

```
rikiz [pass] certificate #1: PEM bundles can hold certificates in any order, but servers 
rikiz [repair] certificate #2: public certificate lifetimes are capped and keep getting sho
rikiz [note] certificate #3: intermediate certificates must be sent by the server; client
rikiz [pass] certificate #4: clock skew on a client makes a fresh certificate look not-ye
rikiz [pass] certificate #5: wildcards cover exactly one label, not sub-subdomains
rikiz [note] certificate #6: the subject CN is ignored by modern clients when a SAN exten
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Strict by default, with flags to loosen. Output is ordered and reproducible. Flags only, no config file.

- v0.1.0: initial tagged release.
