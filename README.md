# nusev

nusev checks network identifiers for cidr fix problems and prints a short, stable report you can diff in CI.

nusev: compact net utility for cidr fix (python)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
python -m nusev input.net
```

- Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

- Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Why

- Most projects meet this problem only at the edges, which is why it is easy to get wrong: zone identifiers such as %eth0 are part of link-local IPv6 text, and IPv6 addresses have several valid textual forms for the same value.

## Install

```sh
pip install git+https://github.com/tahuq/xazud
```

- No runtime dependencies.
- Tested with Python 3.10+.

## Edge cases it handles

- 4-byte ASNs can be written as plain integers or in asdot notation.
- Leading zeros in dotted IPv4 are octal to some libraries.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors).

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

- It does not try to repair every malformed record; it reports what it cannot handle.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Contributing

- Small pull requests with a test case are welcome.

## Background

- Zone identifiers such as %eth0 are part of link-local IPv6 text.
- IPv6 addresses have several valid textual forms for the same value.
- 4-byte ASNs can be written as plain integers or in asdot notation.
- Leading zeros in dotted IPv4 are octal to some libraries.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors).

## Example report

```
nusev: record 1: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
nusev: record 2: ok - IPv6 addresses have several valid textual forms for the same
nusev: record 3: ok - 4-byte ASNs can be written as plain integers or in asdot not
nusev: record 4: fix - leading zeros in dotted IPv4 are octal to some libraries
nusev: record 5: ok - CIDR blocks with host bits set are accepted by some tools an
nusev: record 6: fix - private and reserved ranges change slowly but do change (RFC
nusev: record 7: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
nusev: record 8: ok - IPv6 addresses have several valid textual forms for the same
```

## Testing

- The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation.
- Add a fixture and an expected report for every bug you fix.

## Design choices

- There is no configuration file, only flags.
- Defaults are strict; flags relax them.
- The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
