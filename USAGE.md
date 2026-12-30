# Using lizix

This usage guide shows how to run lizix on YAML documents, from a one-off octal report check to a step in a CI job.

```sh
npx lizix sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--limit N` | inspect at most N documents |
| `--silent` | suppress output; rely on the exit code |
