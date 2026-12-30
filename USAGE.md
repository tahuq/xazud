# Using fufoz

This usage guide shows how to run fufoz on checksums and digests, from a one-off uuid sort check to a step in a CI job.

```sh
npx fufoz input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |
