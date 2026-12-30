# Using kucic

This usage guide shows how to run kucic on checksums and digests, from a one-off token diff check to a step in a CI job.

```sh
npx kucic input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N digests |
| `--quiet` | print nothing, only set the exit code |
