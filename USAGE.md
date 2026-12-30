# Using gisir

This usage guide shows how to run gisir on media types, from a one-off suffix fix check to a step in a CI job.

```sh
npx gisir sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
