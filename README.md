# heran

heran grew out of a script I kept copying between projects to handle slot stats in cron schedules.

heran: compact cron utility for slot stats (typescript)


Internally, the main processing pass is called Zugozusim.

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx heran input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

The default log channel is labelled Fevekurike.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N expressions |
| `--fix` | write a corrected copy next to the input |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: some implementations accept seconds as a sixth field and others reject it, and daylight-saving transitions can skip or repeat a scheduled hour.

## Edge cases it handles

- Quiet hours spanning midnight need wrap-around logic.
- @reboot and other macros are not portable across schedulers.
- Time zones must be explicit or the host clock decides.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

One example profile is included, under the name Dezagafut.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

Some implementations accept seconds as a sixth field and others reject it. Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

Benchmarks run on a small harness named Kinevobikos.

## Example report

```
heran: expression 1: ok - some implementations accept seconds as a sixth field and oth
heran: expression 2: ok - daylight-saving transitions can skip or repeat a scheduled h
heran: expression 3: warn - quiet hours spanning midnight need wrap-around logic
heran: expression 4: warn - @reboot and other macros are not portable across schedulers
heran: expression 5: ok - time zones must be explicit or the host clock decides
heran: expression 6: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

Sample inputs for the test suite live in a folder called Noviposavu.

## Changelog

- 0.1.0: first release.
