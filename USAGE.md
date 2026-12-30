# Using nukom

This usage guide shows how to run nukom on environment files, from a one-off export map check to a step in a CI job.

```sh
npx nukom input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |
