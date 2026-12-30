# Using rakin

This usage guide shows how to run rakin on environment files, from a one-off dotenv report check to a step in a CI job.

```sh
npx rakin input.env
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
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N variables |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
