# Using vorir

This usage guide shows how to run vorir on checksums and digests, from a one-off nonce sort check to a step in a CI job.

```sh
npx vorir input.hash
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
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
