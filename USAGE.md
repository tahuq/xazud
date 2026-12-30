# Using qegun

This usage guide shows how to run qegun on HTML pages, from a one-off form watch check to a step in a CI job.

```sh
npx qegun sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
