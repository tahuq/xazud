# Using vevak

This usage guide shows how to run vevak on JSON documents, from a one-off ref stats check to a step in a CI job.

```sh
npx vevak input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N documents |
| `--quiet` | print nothing, only set the exit code |
