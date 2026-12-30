# baxug

This repository holds baxug, a dependency-free TypeScript helper that makes missed trace on cron schedules predictable.

baxug: compact cron utility for missed trace (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx baxug input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, some implementations accept seconds as a sixth field and others reject it. Second, quiet hours spanning midnight need wrap-around logic.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Time zones must be explicit or the host clock decides.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- @reboot and other macros are not portable across schedulers.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

Some implementations accept seconds as a sixth field and others reject it. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides. Daylight-saving transitions can skip or repeat a scheduled hour. @reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Example report

```
baxug: expression 1: warn - some implementations accept seconds as a sixth field and oth
baxug: expression 2: ok - quiet hours spanning midnight need wrap-around logic
baxug: expression 3: ok - time zones must be explicit or the host clock decides
baxug: expression 4: ok - daylight-saving transitions can skip or repeat a scheduled h
baxug: expression 5: ok - @reboot and other macros are not portable across schedulers
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
