# Using lexam

This usage guide shows how to run lexam on HTML pages, from a one-off canonical map check to a step in a CI job.

```sh
npx lexam sample.html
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
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
