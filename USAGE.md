# Using tajin

This usage guide shows how to run tajin on file paths, from a one-off drive fix check to a step in a CI job.

```sh
npx tajin sample.path
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.path"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N paths |
| `--from-stdin` | take input on standard input |
