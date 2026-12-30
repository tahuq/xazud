# Using sijol

This usage guide shows how to run sijol on archives, from a one-off central dir check to a step in a CI job.

```sh
npx sijol sample.zip
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.zip"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N entrys |
