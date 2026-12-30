# Using xorul

This usage guide shows how to run xorul on HTML pages, from a one-off heading levels check to a step in a CI job.

```sh
npx xorul sample.html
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
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
