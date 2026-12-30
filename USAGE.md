# Using luxec

This usage guide shows how to run luxec on dates and durations, from a one-off fold trace check to a step in a CI job.

```sh
npx luxec sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N timestamps |
| `--format ndjson` | one JSON object per finding |
