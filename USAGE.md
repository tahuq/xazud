# Using lufup

This usage guide shows how to run lufup on UUIDs and IDs, from a one-off text check check to a step in a CI job.

```sh
npx lufup sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
