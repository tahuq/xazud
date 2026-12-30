# Using gutog

This usage guide shows how to run gutog on media types, from a one-off text check check to a step in a CI job.

```sh
npx gutog sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N types |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
