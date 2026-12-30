# Using zukaw

This usage guide shows how to run zukaw on HTML pages, from a one-off heading levels check to a step in a CI job.

```sh
npx zukaw sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
