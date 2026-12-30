# Using duwaq

This usage guide shows how to run duwaq on cron schedules, from a one-off text check check to a step in a CI job.

```sh
npx duwaq input.cron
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
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N expressions |
| `--strict` | fail on the first problem instead of collecting all of them |
