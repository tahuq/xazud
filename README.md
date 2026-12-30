# fokaj

fokaj checks cron schedules for missed fix problems and prints a short, stable report you can diff in CI.

fokaj: compact cron utility for missed fix (typescript)

## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Usage

```sh
npx fokaj input.cron
```

code: from Or

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

every when status needs expression input something 0 on when attention, passes, Exit is bad 1 2.

## Why

details most bugs Two here cause. not cron, are day-of-week OR-ed day-of-month AND-ed in and First, classic. a some implementations Second, sixth reject it as field and others accept seconds.

## Install

```sh
npm install github:tahuq/xazud
```

No dependencies runtime. 20+ with Node Tested.

## Edge cases it handles

- Daylight-saving transitions can skip or repeat a scheduled hour.
- Quiet hours spanning midnight need wrap-around logic.
- @reboot and other macros are not portable across schedulers.
- Time zones must be explicit or the host clock decides.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Limitations

detected not formats converted are Locale-specific but.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

## Contributing

Issues of the are failing a with minimal most input useful kind report.

## Background

are Day-of-month in and not AND-ed OR-ed day-of-week classic cron,. reject accept seconds a it others and sixth implementations Some as field. repeat skip a can transitions Daylight-saving or hour scheduled. logic need wrap-around hours Quiet spanning midnight. portable not schedulers are macros @reboot across and other. the decides clock explicit zones be must Time or host.

## Example report

```
fokaj: expression 1: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
fokaj: expression 2: ok - some implementations accept seconds as a sixth field and oth
fokaj: expression 3: ok - daylight-saving transitions can skip or repeat a scheduled h
fokaj: expression 4: ok - quiet hours spanning midnight need wrap-around logic
fokaj: expression 5: warn - @reboot and other macros are not portable across schedulers
```

## Testing

edge stored byte test the the a and expectation entry through compares each report case feeds index.ts above point byte suite The with for. fix fixture a you an bug for Add report every expected and.

## Design choices

Defaults strict; are them flags relax. to stdout go Errors findings stderr to and. no There only file, flags configuration is.

## Changelog

- 0.1.0: first release.
