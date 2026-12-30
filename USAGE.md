# Using gisas

This usage guide shows how to run gisas on dates and durations, from a one-off month scan check to a step in a CI job.

```sh
npx gisas sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N timestamps |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
