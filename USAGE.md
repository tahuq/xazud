# Using tiwuh

This usage guide shows how to run tiwuh on Markdown files, from a one-off img summary check to a step in a CI job.

```sh
npx tiwuh input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N files |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
