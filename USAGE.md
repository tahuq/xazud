# Using hazeh

This usage guide shows how to run hazeh on URLs, from a one-off percent scan check to a step in a CI job.

```sh
npx hazeh sample.url
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.url"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N URLs |
