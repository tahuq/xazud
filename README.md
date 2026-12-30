# lufup

Use lufup when you want collision trace on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Collision trace checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Setup

```sh
npm install github:tahuq/xazud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx lufup sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## The problem

Edge cases drive this project. Example one: uppercase and lowercase hex forms denote the same UUID. Example two: the nil UUID (all zeros) often slips through validation.

## Checks

- Byte order of UUIDs differs in some Microsoft formats.
- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: variable expansion like ${VAR} is loader-specific, and .env files have no single standard for quoting or escaping.

## Usage

```sh
npx lufup input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Duplicate keys silently override earlier ones.
- Multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Variable expansion like ${VAR} is loader-specific. .env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Export prefixes are accepted by some loaders and not others.
