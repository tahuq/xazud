# cutah

cutah grew out of a script I kept copying between projects to handle ttl sort in network identifiers.

cutah: compact net utility for ttl sort (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, private and reserved ranges change slowly but do change (RFC 6890 and successors). Second, 4-byte ASNs can be written as plain integers or in asdot notation.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m cutah input.net
```

Or from code:

```python
from main import run

status = run(["--strict", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Leading zeros in dotted IPv4 are octal to some libraries.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my network identifiers?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It does not try to repair every malformed record; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Private and reserved ranges change slowly but do change (RFC 6890 and successors). 4-byte ASNs can be written as plain integers or in asdot notation. CIDR blocks with host bits set are accepted by some tools and rejected by others. Leading zeros in dotted IPv4 are octal to some libraries. Zone identifiers such as %eth0 are part of link-local IPv6 text. IPv6 addresses have several valid textual forms for the same value.

## Example report

```
cutah: record 1: ok - private and reserved ranges change slowly but do change (RFC
cutah: record 2: ok - 4-byte ASNs can be written as plain integers or in asdot not
cutah: record 3: warn - CIDR blocks with host bits set are accepted by some tools an
cutah: record 4: fix - leading zeros in dotted IPv4 are octal to some libraries
cutah: record 5: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
cutah: record 6: ok - IPv6 addresses have several valid textual forms for the same
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
