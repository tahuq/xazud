# Using dopop

This usage guide shows how to run dopop on HTML pages, from a one-off srcset diff check to a step in a CI job.

```sh
npx dopop sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
