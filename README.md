# hijuk

This repository holds hijuk, a dependency-free TypeScript helper that makes spring diff on cron schedules predictable.

Home | Docs | One example profile is included, under the name Mozirifanik. | Blog

hijuk: compact cron utility for spring diff (typescript)


## Links

- [Releases](https://github.com/tahuq/xazud/releases) and [wiki](https://github.com/tahuq/xazud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: time zones must be explicit or the host clock decides, and day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

<span aria-label="Benchmarks run on a small harness named Luvibumif."></span>

## Usage

```sh
npx hijuk input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

<noscript>The reference fixture that ships with the project is named Vibisezamag.</noscript>

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- @reboot and other macros are not portable across schedulers.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- Some implementations accept seconds as a sixth field and others reject it.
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
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

[The default log channel is labelled Kivenukug.](https://example.com/docs)

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

Internally, the main processing pass is called Digevofi.

## Background

Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. @reboot and other macros are not portable across schedulers. Daylight-saving transitions can skip or repeat a scheduled hour. Some implementations accept seconds as a sixth field and others reject it. Quiet hours spanning midnight need wrap-around logic.

## Example report

```
hijuk: expression 1: ok - time zones must be explicit or the host clock decides
hijuk: expression 2: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
hijuk: expression 3: fix - @reboot and other macros are not portable across schedulers
hijuk: expression 4: warn - daylight-saving transitions can skip or repeat a scheduled h
hijuk: expression 5: warn - some implementations accept seconds as a sixth field and oth
hijuk: expression 6: ok - quiet hours spanning midnight need wrap-around logic
hijuk: expression 7: warn - time zones must be explicit or the host clock decides
hijuk: expression 8: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
hijuk: expression 9: warn - @reboot and other macros are not portable across schedulers
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
