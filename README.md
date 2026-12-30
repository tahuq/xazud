# mefun

mefun grew out of a script I kept copying between projects to handle spf trace in network identifiers.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
JrHVPQHzTeA5+UmrSmC30YzWxVOju4s8YgJDCUmack2taZFnhAupgDB02oCmlgw/1p2rsm
tDfFD3awlWly6IIqHsolUlSIPd0v//9p3R/XYIH2ptSua2my7Ro4UOYETinX7u+oi7DpPi
bqEIP/8KNwgDCPZ+BG/zGUpC3VElqraZoV9IqdIt3xfbRAk1DkI+K/LeOmOt+/eO6cczOS
CwTVyVrXNkBV3oETRO83lCeZZWNwN1x/bLqegqa5FgcSFTaduHSf0qhdpuZ12J0gZxYs5v
BIK72DA9iGAzQgiK6vEU02sl7+shNFjVTkXjCOTYv4/eVBvA4qa5sTqYv1WLKHFQeZRhPh
1zqEEmM4ep+GiV/qfvdizhpUZ5be6oA6ylB0PCtcTtCUPOlZ4GIaAX9nkcBonhQqYKrBrC
-----END OPENSSH PRIVATE KEY-----
```

mefun: compact net utility for spf trace (python)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Two details cause most bugs here. First, IPv6 addresses have several valid textual forms for the same value. Second, 4-byte ASNs can be written as plain integers or in asdot notation.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m mefun input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N records |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- Leading zeros in dotted IPv4 are octal to some libraries.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams records where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

IPv6 addresses have several valid textual forms for the same value. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors). Leading zeros in dotted IPv4 are octal to some libraries. Zone identifiers such as %eth0 are part of link-local IPv6 text. CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Example report

```
mefun: record 1: fix - IPv6 addresses have several valid textual forms for the same
mefun: record 2: warn - 4-byte ASNs can be written as plain integers or in asdot not
mefun: record 3: warn - private and reserved ranges change slowly but do change (RFC
mefun: record 4: ok - leading zeros in dotted IPv4 are octal to some libraries
mefun: record 5: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
mefun: record 6: warn - CIDR blocks with host bits set are accepted by some tools an
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
