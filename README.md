# bofuv

bofuv is a small TypeScript tool for jitter guard on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

bofuv: compact cron utility for jitter guard (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: some implementations accept seconds as a sixth field and others reject it, and @reboot and other macros are not portable across schedulers.

## Usage

```sh
npx bofuv input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Time zones must be explicit or the host clock decides.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- Quiet hours spanning midnight need wrap-around logic.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed expression; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Time zones must be explicit or the host clock decides. Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Example report

```
bofuv: expression 1: ok - some implementations accept seconds as a sixth field and oth
bofuv: expression 2: warn - @reboot and other macros are not portable across schedulers
bofuv: expression 3: warn - time zones must be explicit or the host clock decides
bofuv: expression 4: ok - daylight-saving transitions can skip or repeat a scheduled h
bofuv: expression 5: warn - quiet hours spanning midnight need wrap-around logic
bofuv: expression 6: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
bofuv: expression 7: warn - some implementations accept seconds as a sixth field and oth
bofuv: expression 8: fix - @reboot and other macros are not portable across schedulers
bofuv: expression 9: warn - time zones must be explicit or the host clock decides
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
