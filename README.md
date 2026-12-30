# xinuk

xinuk takes care of cname fix for DNS records; there is nothing to configure and no outside packages to install.

xinuk - cname fix on DNS records, implemented in TypeScript


## Resources

- Builds are on the [Releases](https://github.com/tahuq/xazud/releases) page, and the docs live in the [wiki](https://github.com/tahuq/xazud/wiki)

## Why this exists

In brief: A name that carries a CNAME cannot hold any other record. In addition: A TXT record over 255 bytes gets divided into multiple strings.

## How to run it

```sh
npx xinuk sample.dns
```

Programmatic use:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.dns"]);
```

Exit values: 0 means clean, 1 means something was found, 2 means the input could not be read.

## Problems it finds

- During evaluation SPF permits no more than 10 DNS lookups.
- A wildcard record does not apply to names that already exist under another record type.
- A final dot makes a name absolute, whereas a name without it may be extended with a search domain.

## Installation

```sh
npm install github:tahuq/xazud
```

One file that relies solely on the standard library and runs on Node 20 or later.

## Switches

| Switch | Behavior |
|---|---|
| `--limit N` | look at no more than N records |
| `-` | use stdin as the source |
| `--fail-fast` | abort on the first finding |
| `--silent` | print nothing and let the exit code speak |
| `--write` | store a fixed-up copy named <input>.fixed |

## Open limitations

Invalid records get reported rather than mended.

## How to help

A patch that brings a fixture is simple to merge.

## Remarks about DNS records

A name that carries a CNAME cannot hold any other record. A TXT record over 255 bytes gets divided into multiple strings. During evaluation SPF permits no more than 10 DNS lookups. A wildcard record does not apply to names that already exist under another record type. A final dot makes a name absolute, whereas a name without it may be extended with a search domain. Resolvers cache TTLs, so a lowered value only takes effect once the earlier TTL has run out.

## Output sample

```
xinuk [repair] record #1: a CNAME cannot coexist with other records at the same name
xinuk [pass] record #2: TXT records longer than 255 bytes are split into several str
xinuk [note] record #3: SPF allows at most 10 DNS lookups during evaluation
xinuk [repair] record #4: wildcard records do not match names that exist with other ty
xinuk [note] record #5: trailing dots make a name absolute; without one it may be co
xinuk [pass] record #6: TTLs are cached by resolvers, so lowering one takes effect o
xinuk [note] record #7: a CNAME cannot coexist with other records at the same name
```

## Verification

Every rule comes with a fixture in tests/ and a matching expected report, and the runner compares the two exactly. Each fixed bug brings along a new fixture.

## Design decisions

When something is ambiguous it is reported instead of guessed at. Findings are written to stdout while diagnostics use stderr. Behavior comes from flags alone, with no config file.

## Release log

- v0.1.0: first tagged version.

## Boundaries

xinuk is limited to cname fix on DNS records. Everything else, for example format conversion or unrelated repairs, is left to other tools, which keeps the output small and predictable.

## Maturity

This is a young project that is nevertheless in daily use. The releases page carries notes for every release, and the changelog file repeats them.
