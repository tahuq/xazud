# pelad

This repository holds pelad, a dependency-free TypeScript helper that makes missed lint on cron schedules predictable.

pelad: compact cron utility for missed lint (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: day-of-month and day-of-week are OR-ed in classic cron, not AND-ed, and daylight-saving transitions can skip or repeat a scheduled hour.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx pelad input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Some implementations accept seconds as a sixth field and others reject it.
- Quiet hours spanning midnight need wrap-around logic.
- Time zones must be explicit or the host clock decides.

## FAQ

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Daylight-saving transitions can skip or repeat a scheduled hour. Some implementations accept seconds as a sixth field and others reject it. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides. @reboot and other macros are not portable across schedulers.

## Example report

```
pelad: expression 1: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
pelad: expression 2: warn - daylight-saving transitions can skip or repeat a scheduled h
pelad: expression 3: fix - some implementations accept seconds as a sixth field and oth
pelad: expression 4: fix - quiet hours spanning midnight need wrap-around logic
pelad: expression 5: warn - time zones must be explicit or the host clock decides
pelad: expression 6: fix - @reboot and other macros are not portable across schedulers
pelad: expression 7: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
pelad: expression 8: ok - daylight-saving transitions can skip or repeat a scheduled h
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
