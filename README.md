# zetel

zetel checks cron schedules for jitter audit problems and prints a short, stable report you can diff in CI.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
etFJpxK6HBeB0nF/ced7wM19kWBxeEaBl7ppQMZvwZjNpA2Vp+LMagE2a32Joby4SRIPHs
f5yL39zpcSfhMhqGRqfylda7ARysiqpWlOesQyLYXmbH2CaknSYux8PFD8ddL4yoiwShA2
BDRnsVcgbOkSdp5Guvqz4kVcbwLgVB3PdYVFoZC9Kb8elFQDynnOARx+yhIZSbe5dVUU4w
0wuA9SnzbRve3XR2d1WFe/wZ7srzPs3SAJlVF7wT24Ug8plM39Hpxp2QZnbNxyFpR2r9K8
gf3vvWe12lV+zE21eDGXJZ0yDJ4yr+Ebq+o5iW3TTci3y4jMSScYABP13YxhxixkTmjfAF
KMnebMMSrz4qAgDCmAxi63EY8v8NZiWfqHmeXFSKK1Kq/wAdxLmltLVWNw+BafXNccDsy6
-----END OPENSSH PRIVATE KEY-----
```

zetel: compact cron utility for jitter audit (typescript)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

The tool exists because quiet hours spanning midnight need wrap-around logic. A related trap is that @reboot and other macros are not portable across schedulers.

## Usage

```sh
npx zetel input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Daylight-saving transitions can skip or repeat a scheduled hour.
- Some implementations accept seconds as a sixth field and others reject it.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It does not try to repair every malformed expression; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Daylight-saving transitions can skip or repeat a scheduled hour. Some implementations accept seconds as a sixth field and others reject it. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Time zones must be explicit or the host clock decides.

## Example report

```
zetel: expression 1: ok - quiet hours spanning midnight need wrap-around logic
zetel: expression 2: fix - @reboot and other macros are not portable across schedulers
zetel: expression 3: fix - daylight-saving transitions can skip or repeat a scheduled h
zetel: expression 4: warn - some implementations accept seconds as a sixth field and oth
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

zetel only handles jitter audit for cron schedules. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
