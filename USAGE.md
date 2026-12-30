# Using nujuh

This usage guide shows how to run nujuh on UUIDs and IDs, from a one-off uuid score check to a step in a CI job.

```sh
npx nujuh sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
