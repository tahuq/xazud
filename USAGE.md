# Using godiz

This usage guide shows how to run godiz on UUIDs and IDs, from a one-off text check check to a step in a CI job.

```sh
npx godiz sample.uuid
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
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N identifiers |
| `--from-stdin` | take input on standard input |
