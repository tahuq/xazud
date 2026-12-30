# Using miseg

This usage guide shows how to run miseg on SQL statements, from a one-off journal fix check to a step in a CI job.

```sh
npx miseg input.sql
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.sql"]);
console.log(status);
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N statements |
| `--fix` | write a corrected copy next to the input |
