# wajeb

wajeb is a small TypeScript tool for spring lint on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

wajeb: compact cron utility for spring lint (typescript)


## Install

```sh
npm install github:tahuq/xazud
```

No runtime dependencies. Tested with Node 20+.

## Example report

```
wajeb: expression 1: fix - quiet hours spanning midnight need wrap-around logic
wajeb: expression 2: ok - some implementations accept seconds as a sixth field and oth
wajeb: expression 3: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
wajeb: expression 4: warn - @reboot and other macros are not portable across schedulers
```
