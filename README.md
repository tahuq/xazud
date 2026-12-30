# zevas

zevas grew out of a script I kept copying between projects to handle range diff in cron schedules.

zevas: compact cron utility for range diff (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx zevas input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |

## Why

The tool exists because daylight-saving transitions can skip or repeat a scheduled hour. A related trap is that quiet hours spanning midnight need wrap-around logic.

## Edge cases it handles

- Time zones must be explicit or the host clock decides.
- Some implementations accept seconds as a sixth field and others reject it.
- @reboot and other macros are not portable across schedulers.

## FAQ

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides. Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Example report

```
zevas: expression 1: fix - daylight-saving transitions can skip or repeat a scheduled h
zevas: expression 2: warn - quiet hours spanning midnight need wrap-around logic
zevas: expression 3: fix - time zones must be explicit or the host clock decides
zevas: expression 4: warn - some implementations accept seconds as a sixth field and oth
zevas: expression 5: fix - @reboot and other macros are not portable across schedulers
zevas: expression 6: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
zevas: expression 7: fix - daylight-saving transitions can skip or repeat a scheduled h
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
