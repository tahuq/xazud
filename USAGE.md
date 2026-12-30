# Using webej

This usage guide shows how to run webej on JSON documents, from a one-off path watch check to a step in a CI job.

```sh
npx webej input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N documents |
| `--quiet` | print nothing, only set the exit code |
