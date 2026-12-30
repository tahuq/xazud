# Using wiguc

This usage guide shows how to run wiguc on media types, from a one-off text check check to a step in a CI job.

```sh
npx wiguc sample.mime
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
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N types |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
