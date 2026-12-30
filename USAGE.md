# Using zupaw

This usage guide shows how to run zupaw on file paths, from a one-off hidden guard check to a step in a CI job.

```sh
npx zupaw sample.path
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.path"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
