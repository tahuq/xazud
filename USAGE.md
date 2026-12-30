# Using kiwup

This usage guide shows how to run kiwup on media types, from a one-off part summary check to a step in a CI job.

```sh
npx kiwup sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
