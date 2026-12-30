# hupam

This repository holds hupam, a dependency-free Python helper that makes ptr report on network identifiers predictable.

hupam: compact net utility for ptr report (python)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, IPv6 addresses have several valid textual forms for the same value. Second, leading zeros in dotted IPv4 are octal to some libraries.

## Usage

```sh
python -m hupam input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- 4-byte ASNs can be written as plain integers or in asdot notation.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N records |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

IPv6 addresses have several valid textual forms for the same value. Leading zeros in dotted IPv4 are octal to some libraries. Private and reserved ranges change slowly but do change (RFC 6890 and successors). 4-byte ASNs can be written as plain integers or in asdot notation. CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text.

## Example report

```
hupam: record 1: fix - IPv6 addresses have several valid textual forms for the same
hupam: record 2: ok - leading zeros in dotted IPv4 are octal to some libraries
hupam: record 3: ok - private and reserved ranges change slowly but do change (RFC
hupam: record 4: ok - 4-byte ASNs can be written as plain integers or in asdot not
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

hupam only handles ptr report for network identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
