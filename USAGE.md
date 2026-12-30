# Using bipas

This usage guide shows how to run bipas on checksums and digests, from a one-off etag sort check to a step in a CI job.

```sh
npx bipas input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N digests |
| `--strict` | fail on the first problem instead of collecting all of them |
