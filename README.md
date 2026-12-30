# vavun

vavun checks environment files for toml watch problems and prints a short, stable report you can diff in CI.

vavun: compact env utility for toml watch (typescript)


## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx vavun input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Example report

```
vavun: variable 1: ok - secrets end up in .env files that get committed
vavun: variable 2: warn - export prefixes are accepted by some loaders and not others
vavun: variable 3: fix - duplicate keys silently override earlier ones
vavun: variable 4: warn - .env files have no single standard for quoting or escaping
vavun: variable 5: ok - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.
