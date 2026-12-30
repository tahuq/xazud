# Using bibol

This usage guide shows how to run bibol on JSON documents, from a one-off utf16 scan check to a step in a CI job.

```sh
npx bibol input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N documents |
| `--fix` | write a corrected copy next to the input |
