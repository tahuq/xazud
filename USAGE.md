# Using vuteq

This usage guide shows how to run vuteq on network identifiers, from a one-off cidr lint check to a step in a CI job.

```sh
npx vuteq input.net
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.net"]);
console.log(status);
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
