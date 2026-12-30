# vuteq

vuteq checks network identifiers for cidr lint problems and prints a short, stable report you can diff in CI.

vuteq: compact net utility for cidr lint (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx vuteq input.net
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.net"]);
console.log(status);
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, private and reserved ranges change slowly but do change (RFC 6890 and successors). Second, IPv6 addresses have several valid textual forms for the same value.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- 4-byte ASNs can be written as plain integers or in asdot notation.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my network identifiers?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams records where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Private and reserved ranges change slowly but do change (RFC 6890 and successors). IPv6 addresses have several valid textual forms for the same value. 4-byte ASNs can be written as plain integers or in asdot notation. CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text. Leading zeros in dotted IPv4 are octal to some libraries.

## Example report

```
vuteq: record 1: ok - private and reserved ranges change slowly but do change (RFC
vuteq: record 2: fix - IPv6 addresses have several valid textual forms for the same
vuteq: record 3: ok - 4-byte ASNs can be written as plain integers or in asdot not
vuteq: record 4: warn - CIDR blocks with host bits set are accepted by some tools an
vuteq: record 5: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
vuteq: record 6: warn - leading zeros in dotted IPv4 are octal to some libraries
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
